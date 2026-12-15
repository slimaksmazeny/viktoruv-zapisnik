package cz.viktor.zapisnik;
import android.*;import android.app.*;import android.content.*;import android.content.pm.PackageManager;import android.net.Uri;import android.os.*;import android.provider.MediaStore;import android.util.Base64;import android.view.*;import android.webkit.*;import java.io.*;import java.util.*;

public class Main extends Activity {
  static final String HOST="slimaksmazeny.github.io",PATH="/viktoruv-zapisnik/",HOME="https://"+HOST+PATH;
  static final int PICK=1,SAVE=2,P_CAM=3,P_SHOT=4;
  WebView w;volatile boolean bundled=false;ValueCallback<Uri[]> pick;PermissionRequest camReq;WebChromeClient.FileChooserParams pickPar;byte[] saveData;String saveId;

  protected void onCreate(Bundle b){
    super.onCreate(b);
    if(Build.VERSION.SDK_INT>=33)setRecentsScreenshotEnabled(false);
    w=new WebView(this);w.setBackgroundColor(0xFF08080A);w.setOverScrollMode(View.OVER_SCROLL_NEVER);setContentView(w);
    WebSettings s=w.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setDatabaseEnabled(true);s.setMediaPlaybackRequiresUserGesture(false);
    s.setAllowFileAccess(false);s.setAllowContentAccess(true);s.setGeolocationEnabled(false);s.setTextZoom(100);s.setSupportZoom(false);s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
    s.setUserAgentString(s.getUserAgentString()+" ViktorApp/1.0");
    w.addJavascriptInterface(new Bridge(),"ViktorNative");
    w.setWebViewClient(new WebViewClient(){
      boolean ours(Uri u){return "https".equals(u.getScheme())&&HOST.equals(u.getHost())&&u.getPath()!=null&&u.getPath().startsWith(PATH);}
      /* V aplikaci se otevírá jen zápisník, cokoli jiného jde do prohlížeče. */
      public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){if(ours(r.getUrl()))return false;try{startActivity(new Intent(Intent.ACTION_VIEW,r.getUrl()));}catch(Exception e){}return true;}
      /* Bez internetu a bez uložené kopie se použije verze přibalená v APK, na stejné adrese, takže vidí stejná data. */
      public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r){
        Uri u=r.getUrl();if(!bundled||!ours(u)||!"GET".equals(r.getMethod()))return null;String p=u.getPath().substring(PATH.length());
        try{if(p.isEmpty()||p.equals("index.html"))return new WebResourceResponse("text/html","utf-8",getAssets().open("index.html"));if(p.equals("icon.png"))return new WebResourceResponse("image/png",null,getAssets().open("icon.png"));}catch(IOException e){}
        return null;}
      void fall(WebResourceRequest r){if(r.isForMainFrame()&&!bundled){bundled=true;w.post(()->w.loadUrl(HOME));}}
      public void onReceivedError(WebView v,WebResourceRequest r,WebResourceError e){fall(r);}
      public void onReceivedHttpError(WebView v,WebResourceRequest r,WebResourceResponse e){fall(r);}
      public void onReceivedSslError(WebView v,SslErrorHandler h,android.net.http.SslError e){h.cancel();if(!bundled){bundled=true;w.post(()->w.loadUrl(HOME));}}
      public boolean onRenderProcessGone(WebView v,RenderProcessGoneDetail d){recreate();return true;}
    });
    w.setWebChromeClient(new WebChromeClient(){
      public void onPermissionRequest(PermissionRequest r){runOnUiThread(()->{
        boolean vid=Arrays.asList(r.getResources()).contains(PermissionRequest.RESOURCE_VIDEO_CAPTURE);
        if(!vid||!HOST.equals(r.getOrigin().getHost())){r.deny();return;}
        if(has(Manifest.permission.CAMERA))r.grant(new String[]{PermissionRequest.RESOURCE_VIDEO_CAPTURE});else{camReq=r;requestPermissions(new String[]{Manifest.permission.CAMERA},P_CAM);}});}
      public boolean onShowFileChooser(WebView v,ValueCallback<Uri[]> cb,FileChooserParams p){
        if(pick!=null)pick.onReceiveValue(null);pick=cb;pickPar=p;
        if(p.isCaptureEnabled()&&!has(Manifest.permission.CAMERA))requestPermissions(new String[]{Manifest.permission.CAMERA},P_SHOT);else choose(p.isCaptureEnabled());return true;}
    });
    if(b!=null&&w.restoreState(b)!=null)return;
    w.loadUrl(HOME);
  }
  boolean has(String p){return checkSelfPermission(p)==PackageManager.PERMISSION_GRANTED;}
  void choose(boolean shot){
    try{
      Intent i;
      if(shot){File f=Shot.file(this);f.delete();f.createNewFile();i=new Intent(MediaStore.ACTION_IMAGE_CAPTURE).putExtra(MediaStore.EXTRA_OUTPUT,Shot.URI).addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION|Intent.FLAG_GRANT_READ_URI_PERMISSION);i.setClipData(ClipData.newRawUri("",Shot.URI));}
      else{boolean img=pickPar!=null&&pickPar.getAcceptTypes().length>0&&pickPar.getAcceptTypes()[0].startsWith("image");i=new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType(img?"image/*":"*/*");}
      startActivityForResult(i,PICK);
    }catch(Exception e){if(pick!=null){pick.onReceiveValue(null);pick=null;}}
  }
  public void onRequestPermissionsResult(int c,String[] p,int[] g){
    boolean ok=g.length>0&&g[0]==PackageManager.PERMISSION_GRANTED;
    if(c==P_CAM&&camReq!=null){if(ok)camReq.grant(new String[]{PermissionRequest.RESOURCE_VIDEO_CAPTURE});else camReq.deny();camReq=null;}
    if(c==P_SHOT)choose(ok);
  }
  protected void onActivityResult(int c,int r,Intent d){
    if(c==PICK&&pick!=null){Uri u=null;if(r==RESULT_OK){u=d!=null?d.getData():null;if(u==null&&Shot.file(this).length()>0)u=Shot.URI;}pick.onReceiveValue(u==null?null:new Uri[]{u});pick=null;}
    if(c==SAVE&&saveId!=null){String res="cancel";if(r==RESULT_OK&&d!=null&&d.getData()!=null)res=write(d.getData(),saveData)?"file":"no";reply(saveId,res);saveId=null;saveData=null;}
  }
  boolean write(Uri u,byte[] b){try(OutputStream o=getContentResolver().openOutputStream(u,"w")){o.write(b);return true;}catch(Exception e){return false;}}
  void reply(String id,String res){w.evaluateJavascript("window.__vn&&__vn('"+id+"','"+res+"')",null);}

  class Bridge {
    /** Obrázek jde do galerie, u ostatních souborů si uživatel vybere místo (třeba Disk Google). */
    @JavascriptInterface public void save(String id,String name,String mime,String b64){
      final String sid=id.replaceAll("[^a-z0-9]",""),n=name.replaceAll("[^A-Za-z0-9._-]","_");final byte[] b;
      try{b=Base64.decode(b64,Base64.DEFAULT);}catch(Exception e){runOnUiThread(()->reply(sid,"no"));return;}
      if(mime.equals("image/png")&&Build.VERSION.SDK_INT>=29){
        ContentValues v=new ContentValues();v.put(MediaStore.Images.Media.DISPLAY_NAME,n);v.put(MediaStore.Images.Media.MIME_TYPE,mime);v.put(MediaStore.Images.Media.RELATIVE_PATH,"Pictures/Zapisnik");
        Uri u=null;try{u=getContentResolver().insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI,v);}catch(Exception e){}
        if(u!=null&&write(u,b)){runOnUiThread(()->reply(sid,"file"));return;}
      }
      runOnUiThread(()->{saveId=sid;saveData=b;try{startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(mime.equals("image/png")?mime:"application/json").putExtra(Intent.EXTRA_TITLE,n),SAVE);}catch(Exception e){saveId=null;saveData=null;reply(sid,"no");}});
    }
    @JavascriptInterface public boolean copy(String t){
      try{ClipData c=ClipData.newPlainText("Záloha",t);if(Build.VERSION.SDK_INT>=33){PersistableBundle x=new PersistableBundle();x.putBoolean(ClipDescription.EXTRA_IS_SENSITIVE,true);c.getDescription().setExtras(x);}((ClipboardManager)getSystemService(CLIPBOARD_SERVICE)).setPrimaryClip(c);return true;}catch(Exception e){return false;}
    }
    @JavascriptInterface public void exit(){runOnUiThread(()->moveTaskToBack(true));}
    @JavascriptInterface public void bars(boolean light){runOnUiThread(()->{Window x=getWindow();int c=light?0xFFF5F3EE:0xFF08080A;x.setStatusBarColor(c);x.setNavigationBarColor(light?0xFFFFFFFF:0xFF111115);x.getDecorView().setSystemUiVisibility(light?View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR|View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR:0);w.setBackgroundColor(c);});}
  }
  public void onBackPressed(){w.evaluateJavascript("(function(){if(typeof goBack!=='function')return 0;goBack();return 1})()",r->{if(!"1".equals(r))moveTaskToBack(true);});}
  protected void onPause(){super.onPause();w.onPause();CookieManager.getInstance().flush();}
  protected void onResume(){super.onResume();w.onResume();}
  protected void onSaveInstanceState(Bundle b){super.onSaveInstanceState(b);w.saveState(b);}
  protected void onDestroy(){w.destroy();super.onDestroy();}
}
