from pathlib import Path

manifest = Path("android/app/src/main/AndroidManifest.xml")
manifest_text = manifest.read_text(encoding="utf-8")
metadata = """
        <meta-data
            android:name="com.google.android.gms.ads.APPLICATION_ID"
            android:value="@string/admob_app_id" />
"""
if "com.google.android.gms.ads.APPLICATION_ID" not in manifest_text:
    manifest_text = manifest_text.replace("</application>", metadata + "\n    </application>")
manifest.write_text(manifest_text, encoding="utf-8")

strings = Path("android/app/src/main/res/values/strings.xml")
strings.parent.mkdir(parents=True, exist_ok=True)
if strings.exists():
    strings_text = strings.read_text(encoding="utf-8")
else:
    strings_text = '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n</resources>\n'

def set_string(xml, name, value):
    import re
    pattern = rf'<string name="{re.escape(name)}">.*?</string>'
    replacement = f'<string name="{name}">{value}</string>'
    if re.search(pattern, xml, flags=re.S):
        return re.sub(pattern, replacement, xml, count=1, flags=re.S)
    return xml.replace("</resources>", f"    {replacement}\n</resources>")

strings_text = set_string(strings_text, "app_name", "Pivotcalc")
strings_text = set_string(strings_text, "admob_app_id", "ca-app-pub-3940256099942544~3347511713")
strings.write_text(strings_text, encoding="utf-8")
