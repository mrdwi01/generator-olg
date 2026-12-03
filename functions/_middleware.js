export async function onRequest(context) {
  const auth = context.request.headers.get("Authorization");

  // Daftar akun yang diizinkan masuk ke server (format: "username:password")
  const daftarAkun = [
    "admin:Passwordadmin2026",
    "user:Passworduser2026"
  ];

  // Ubah semua daftar akun ke format Basic Auth
  const validAuths = daftarAkun.map(akun => "Basic " + btoa(akun));

  if (!auth || !validAuths.includes(auth)) {
    return new Response("Akses Ditolak - Masukkan Username dan Password", {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="Area Terbatas Generator"'
      }
    });
  }

  return await context.next();
}
