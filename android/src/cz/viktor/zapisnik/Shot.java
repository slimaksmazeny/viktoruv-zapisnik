package cz.viktor.zapisnik;
import android.content.*;import android.database.*;import android.net.Uri;import android.os.ParcelFileDescriptor;import android.provider.OpenableColumns;import java.io.*;
/** Jediný dočasný soubor v cache, kam foťák telefonu uloží snímek. */
public class Shot extends ContentProvider {
  static final Uri URI=Uri.parse("content://cz.viktor.zapisnik.shot/foto.jpg");
  static File file(Context c){return new File(c.getCacheDir(),"foto.jpg");}
  public boolean onCreate(){return true;}
  public String getType(Uri u){return "image/jpeg";}
  public ParcelFileDescriptor openFile(Uri u,String m) throws FileNotFoundException {
    if(!URI.equals(u))throw new FileNotFoundException();
    return ParcelFileDescriptor.open(file(getContext()),ParcelFileDescriptor.parseMode(m));}
  public Cursor query(Uri u,String[] p,String s,String[] a,String o){
    MatrixCursor c=new MatrixCursor(new String[]{OpenableColumns.DISPLAY_NAME,OpenableColumns.SIZE});c.addRow(new Object[]{"foto.jpg",file(getContext()).length()});return c;}
  public Uri insert(Uri u,ContentValues v){return null;}
  public int delete(Uri u,String s,String[] a){return 0;}
  public int update(Uri u,ContentValues v,String s,String[] a){return 0;}
}
