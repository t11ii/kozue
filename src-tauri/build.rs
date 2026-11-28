fn main() {
    // Recompile the Windows executable's icon resource when the artwork changes.
    println!("cargo:rerun-if-changed=icons/icon.ico");
    tauri_build::build()
}
