import CodeBlock from "@/components/CodeBlock";
import SubmissionBox from "@/components/SubmissionBox";
import {
  BonusReactCollapsible,
  Modul7ProgressProvider,
  Modul7ProgressSummary,
  OsCommandTabs,
  OsSetupTabs,
  StepHeader,
} from "@/components/Modul7Interactive";

export default function Pertemuan7({ subId }: { subId?: string }) {
  const calloutInfo = (title: string, text: React.ReactNode) => (
    <div className="callout callout-info">
      <svg
        width="18"
        height="18"
        viewBox="0 0 20 20"
        fill="none"
        style={{ flexShrink: 0, marginTop: "2px", color: "var(--color-accent)" }}
      >
        <circle cx="10" cy="10" r="8.5" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M10 9v5M10 6.5v.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <div className="callout-body">
        <p style={{ fontWeight: 600, marginBottom: "0.35rem", color: "var(--color-accent)" }}>
          {title}
        </p>
        <div style={{ fontSize: "0.875rem", color: "var(--color-text-secondary)", lineHeight: 1.65 }}>
          {typeof text === "string" ? <p>{text}</p> : text}
        </div>
      </div>
    </div>
  );

  const calloutTroubleshooting = (title: string, text: React.ReactNode) => (
    <div className="callout callout-warning">
      <svg
        width="18"
        height="18"
        viewBox="0 0 20 20"
        fill="none"
        style={{ flexShrink: 0, marginTop: "2px", color: "var(--color-amber-500)" }}
      >
        <path
          d="M10 3L18 17H2L10 3z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M10 9v4M10 14.5v.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <div className="callout-body">
        <p style={{ fontWeight: 600, marginBottom: "0.35rem" }}>
          Troubleshooting: {title}
        </p>
        <div style={{ fontSize: "0.875rem", color: "var(--color-text-secondary)", lineHeight: 1.65 }}>
          {typeof text === "string" ? <p>{text}</p> : text}
        </div>
      </div>
    </div>
  );

  const calloutCheckpoint = (tahap: string, title: string, text: React.ReactNode) => (
    <div
      style={{
        marginTop: "1.25rem",
        marginBottom: "1.5rem",
        padding: "1rem 1.25rem",
        borderRadius: "10px",
        border: "1px solid rgba(59, 130, 246, 0.35)",
        backgroundColor: "rgba(59, 130, 246, 0.05)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
        <strong style={{ color: "var(--color-accent)", fontSize: "0.95rem" }}>
          Cek Hasil ({tahap}): {title}
        </strong>
      </div>
      <div style={{ fontSize: "0.9rem", color: "var(--color-text-primary)", lineHeight: 1.65 }}>
        {text}
      </div>
    </div>
  );

  const stepRecap = (stepLabel: string, text: React.ReactNode) => (
    <div
      style={{
        marginTop: "1.25rem",
        marginBottom: "1.75rem",
        padding: "1rem 1.25rem",
        borderRadius: "10px",
        border: "1px solid rgba(16, 185, 129, 0.35)",
        backgroundColor: "rgba(16, 185, 129, 0.06)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--color-emerald-600)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
        <strong style={{ color: "var(--color-emerald-600)", fontSize: "0.95rem" }}>
          Apa yang Baru Saja Dilakukan? ({stepLabel})
        </strong>
      </div>
      <div style={{ fontSize: "0.9rem", color: "var(--color-text-primary)", lineHeight: 1.65 }}>
        {text}
      </div>
    </div>
  );

  const showSection = (id: string) => !subId || subId === id;

  return (
    <Modul7ProgressProvider>
      {showSection("dasar-teori") && (
        <section id="dasar-teori">
          <h2>Dasar Teori &amp; Arsitektur Aplikasi</h2>
          <p>
            Pada Pertemuan 7 ini kita membangun aplikasi backend REST API pengelolaan produk (<code>ProductsAPI</code>) yang terstruktur secara berlapis: mulai dari koneksi basis data PostgreSQL, pemodelan ORM, migrasi skema otomatis, validasi masukan, hingga pemisahan logika bisnis pada <em>service layer</em>.
          </p>

          <ul>
            <li>
              <strong>SQLAlchemy:</strong> Toolkit SQL Python dan Object-Relational Mapper (ORM) yang fleksibel. SQLAlchemy menggunakan Python Database API (DBAPI) untuk berkomunikasi dengan berbagai basis data relasional sambil memetakan tabel database ke class Python.
            </li>
            <li>
              <strong>Alembic:</strong> Alat migrasi basis data resmi untuk SQLAlchemy yang mendukung evolusi skema secara bertahap (<code>upgrade</code> dan <code>downgrade</code>) sehingga perubahan tabel tetap konsisten antar anggota tim.
            </li>
            <li>
              <strong>Pyramid:</strong> Framework web Python yang modular dan skalabel untuk membangun aplikasi web maupun layanan RESTful API dengan konfigurasi yang eksplisit dan transparan.
            </li>
          </ul>

          <h3>Komponen Utama Arsitektur (Pola MVC untuk RESTful API)</h3>
          <p>
            Aplikasi ini menerapkan pola MVC yang disesuaikan untuk layanan REST API dengan menambahkan lapisan <em>Schemas</em>, <em>Services</em>, dan <em>Migration</em> agar tanggung jawab tiap modul tetap jelas:
          </p>

          <div className="m7-table-wrapper">
            <table className="m7-table">
              <thead>
                <tr>
                  <th>Komponen</th>
                  <th>Deskripsi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Models</strong></td>
                  <td>Representasi data aplikasi menggunakan SQLAlchemy ORM, mendefinisikan tabel database dan relasi antar entitas.</td>
                </tr>
                <tr>
                  <td><strong>Views</strong></td>
                  <td>Endpoint API yang menangani permintaan HTTP dan merespons dengan data yang sesuai.</td>
                </tr>
                <tr>
                  <td><strong>Schemas</strong></td>
                  <td>Struktur validasi (Marshmallow) untuk menjamin integritas data masukan dan keluaran.</td>
                </tr>
                <tr>
                  <td><strong>Services</strong></td>
                  <td>Lapisan logika bisnis yang menghubungkan <em>views</em> dengan <em>models</em>.</td>
                </tr>
                <tr>
                  <td><strong>Migration</strong></td>
                  <td>Perubahan skema database yang dikelola oleh Alembic untuk evolusi database yang terkontrol.</td>
                </tr>
              </tbody>
            </table>
          </div>

          {calloutInfo(
            "Mengapa Memisahkan Views, Schemas, Services, dan Models?",
            "Dengan pemisahan tanggung jawab ini, layer Views hanya fokus membaca HTTP request dan mengirim HTTP response, Schemas memastikan format data valid, Services menyimpan aturan bisnis (seperti soft delete dan pengecekan SKU duplikat), sedangkan Models mendefinisikan struktur tabel database."
          )}
        </section>
      )}

      {showSection("alat-bahan") && (
        <section id="alat-bahan">
          <h2>Alat, Bahan &amp; Panduan Instalasi Persiapan</h2>
          <p>
            Sebelum memulai Langkah 1, pastikan seluruh perangkat lunak inti berikut sudah terpasang sesuai versi yang disarankan agar tidak terjadi error kompatibilitas di tengah praktikum:
          </p>

          <div className="m7-table-wrapper">
            <table className="m7-table">
              <thead>
                <tr>
                  <th>Perangkat / Tool</th>
                  <th>Versi Disarankan</th>
                  <th>Status</th>
                  <th>Fungsi di Modul 7</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Python</strong></td>
                  <td><code>3.10</code> sampai <code>3.13</code> (min. 3.9)</td>
                  <td>Wajib</td>
                  <td>Runtime backend Pyramid, SQLAlchemy 2.0, Alembic, Marshmallow, dan <code>pytest</code>.</td>
                </tr>
                <tr>
                  <td><strong>PostgreSQL</strong> (atau <strong>Docker</strong>)</td>
                  <td>PostgreSQL <code>15</code> / <code>16</code> / <code>17</code> (min. 12)</td>
                  <td>Wajib (pilih salah satu)</td>
                  <td>Server database relasional untuk menyimpan tabel <code>products</code>.</td>
                </tr>
                <tr>
                  <td><strong>Git</strong></td>
                  <td>Versi terbaru</td>
                  <td>Wajib</td>
                  <td>Dibutuhkan oleh <code>cookiecutter</code> untuk mengunduh template Pyramid dari GitHub dan push tugas.</td>
                </tr>
                <tr>
                  <td><strong>VS Code</strong></td>
                  <td>Versi terbaru</td>
                  <td>Wajib</td>
                  <td>Code editor dengan ekstensi <em>Python</em> (Microsoft) dan <em>PostgreSQL</em>.</td>
                </tr>
                <tr>
                  <td><strong>Node.js (npm)</strong></td>
                  <td><code>20 LTS</code> atau <code>22 LTS</code></td>
                  <td>Opsional (Bonus React)</td>
                  <td>Menjalankan frontend React + Vite + Tailwind CSS v4.</td>
                </tr>
                <tr>
                  <td><strong>Postman / Insomnia</strong></td>
                  <td>Versi terbaru</td>
                  <td>Opsional</td>
                  <td>Alternatif visual selain <code>curl</code> / <code>Invoke-RestMethod</code> untuk menguji REST API.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Panduan Instalasi per Sistem Operasi</h3>
          <p>
            Pilih sistem operasi perangkat Anda di bawah ini. Anda bisa memilih jalur <strong>instalasi via Website (GUI)</strong> maupun jalur cepat <strong>via Terminal (CLI)</strong>:
          </p>

          <OsSetupTabs
            groupId="setup-os-guide"
            tabs={[
              {
                id: "macos",
                label: "macOS",
                content: (
                  <div>
                    <h4>Opsi A: Instalasi via Website (Installer GUI)</h4>
                    <ul>
                      <li>
                        <strong>Python 3.12 / 3.13:</strong> Unduh installer <code>.pkg</code> resmi di{" "}
                        <a href="https://www.python.org/downloads/macos/" target="_blank" rel="noopener noreferrer">
                          python.org/downloads/macos
                        </a>{" "}
                        lalu ikuti wizard instalasi sampai selesai.
                      </li>
                      <li>
                        <strong>PostgreSQL 15/16/17:</strong> Unduh{" "}
                        <a href="https://postgresapp.com/" target="_blank" rel="noopener noreferrer">
                          Postgres.app
                        </a>{" "}
                        (paling praktis di macOS, cukup klik <em>Initialize</em> lalu ikuti petunjuk PATH untuk <code>psql</code>), <strong>atau</strong> gunakan{" "}
                        <a href="https://www.docker.com/products/docker-desktop/" target="_blank" rel="noopener noreferrer">
                          Docker Desktop
                        </a>{" "}
                        jika ingin menjalankan PostgreSQL lewat container.
                      </li>
                      <li>
                        <strong>VS Code &amp; Postman:</strong> Unduh di{" "}
                        <a href="https://code.visualstudio.com/" target="_blank" rel="noopener noreferrer">
                          code.visualstudio.com
                        </a>{" "}
                        dan{" "}
                        <a href="https://www.postman.com/downloads/" target="_blank" rel="noopener noreferrer">
                          postman.com/downloads
                        </a>{" "}
                        (opsional).
                      </li>
                      <li>
                        <strong>Node.js 22 LTS (khusus Bonus React):</strong> Unduh installer LTS di{" "}
                        <a href="https://nodejs.org/" target="_blank" rel="noopener noreferrer">
                          nodejs.org
                        </a>.
                      </li>
                    </ul>

                    <h4>Opsi B: Instalasi Cepat via Terminal (Homebrew)</h4>
                    <p>
                      Jika sudah memasang <a href="https://brew.sh/" target="_blank" rel="noopener noreferrer">Homebrew</a>, seluruh kebutuhan inti bisa dipasang sekaligus lewat Terminal:
                    </p>
                    <CodeBlock language="bash" filename="Terminal (macOS - Homebrew)">{`# 1. Pasang Git, Python 3.12, dan PostgreSQL 16
brew install git python@3.12 postgresql@16

# 2. (Opsional untuk Bonus React) Pasang Node.js 22 LTS
brew install node@22

# 3. Jalankan service PostgreSQL 16
brew services start postgresql@16

# 4. Pastikan role 'postgres' tersedia dengan password 'postgres'
psql postgres -c "CREATE ROLE postgres WITH SUPERUSER LOGIN PASSWORD 'postgres';"`}</CodeBlock>
                    <p className="m7-os-note">
                      Catatan: Jika perintah <code>psql</code> belum dikenali setelah <code>brew install postgresql@16</code>, tambahkan PATH PostgreSQL sesuai instruksi yang ditampilkan Homebrew di akhir instalasi (biasanya <code>export PATH=&quot;/opt/homebrew/opt/postgresql@16/bin:$PATH&quot;</code> di <code>~/.zshrc</code>).
                    </p>
                  </div>
                ),
              },
              {
                id: "linux",
                label: "Linux (Ubuntu / Debian)",
                content: (
                  <div>
                    <h4>Opsi A: Instalasi via Terminal (APT, Direkomendasikan)</h4>
                    <p>
                      Di Ubuntu/Debian, paket <code>python3-venv</code> wajib dipasang secara terpisah agar perintah <code>python3 -m venv venv</code> tidak gagal:
                    </p>
                    <CodeBlock language="bash" filename="Terminal (Ubuntu / Debian)">{`# 1. Perbarui indeks paket dan pasang Python, venv, pip, Git, cURL, serta PostgreSQL
sudo apt update
sudo apt install -y python3 python3-venv python3-pip git curl postgresql postgresql-contrib

# 2. Aktifkan service PostgreSQL
sudo systemctl enable --now postgresql

# 3. Set password user 'postgres' menjadi 'postgres' agar cocok dengan .env
sudo -u postgres psql -c "ALTER USER postgres WITH PASSWORD 'postgres';"

# 4. (Opsional untuk Bonus React) Pasang Node.js 22 LTS via NodeSource
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs`}</CodeBlock>

                    <h4>Opsi B: Instalasi via Website (GUI / Package)</h4>
                    <ul>
                      <li>
                        <strong>VS Code:</strong> Unduh paket <code>.deb</code> (Ubuntu/Debian) atau <code>.rpm</code> (Fedora) di{" "}
                        <a href="https://code.visualstudio.com/" target="_blank" rel="noopener noreferrer">
                          code.visualstudio.com
                        </a>.
                      </li>
                      <li>
                        <strong>Docker Engine (alternatif PostgreSQL lokal):</strong> Ikuti panduan resmi di{" "}
                        <a href="https://docs.docker.com/engine/install/" target="_blank" rel="noopener noreferrer">
                          docs.docker.com/engine/install
                        </a>.
                      </li>
                      <li>
                        <strong>Postman / Insomnia (opsional):</strong> Unduh di{" "}
                        <a href="https://www.postman.com/downloads/" target="_blank" rel="noopener noreferrer">
                          postman.com/downloads
                        </a>.
                      </li>
                    </ul>
                    <p className="m7-os-note">
                      Catatan untuk distro lain (Fedora/Arch): gunakan <code>dnf</code> atau <code>pacman</code> dengan nama paket setara (<code>python3</code>, <code>git</code>, <code>postgresql-server</code>).
                    </p>
                  </div>
                ),
              },
              {
                id: "windows",
                label: "Windows 10 / 11",
                content: (
                  <div>
                    <h4>Opsi A: Instalasi via Website (Installer .exe, Paling Mudah)</h4>
                    <ul>
                      <li>
                        <strong>Python 3.12 / 3.13:</strong> Unduh di{" "}
                        <a href="https://www.python.org/downloads/windows/" target="_blank" rel="noopener noreferrer">
                          python.org/downloads/windows
                        </a>. Saat installer terbuka, <strong>WAJIB centang kotak &quot;Add python.exe to PATH&quot;</strong> sebelum klik <em>Install Now</em>.
                      </li>
                      <li>
                        <strong>PostgreSQL 15/16/17:</strong> Unduh installer EDB di{" "}
                        <a href="https://www.postgresql.org/download/windows/" target="_blank" rel="noopener noreferrer">
                          postgresql.org/download/windows
                        </a>. Saat instalasi, catat password superuser <code>postgres</code> (disarankan isi <code>postgres</code> agar sesuai <code>.env</code>) dan biarkan port default <code>5432</code>. Alternatif lain: pasang{" "}
                        <a href="https://www.docker.com/products/docker-desktop/" target="_blank" rel="noopener noreferrer">
                          Docker Desktop
                        </a>.
                      </li>
                      <li>
                        <strong>Git for Windows:</strong> Unduh di{" "}
                        <a href="https://git-scm.com/download/win" target="_blank" rel="noopener noreferrer">
                          git-scm.com/download/win
                        </a>{" "}
                        (klik <em>Next</em> dengan opsi default agar <code>git</code> masuk PATH).
                      </li>
                      <li>
                        <strong>VS Code &amp; Node.js 22 LTS (Bonus React):</strong> Unduh di{" "}
                        <a href="https://code.visualstudio.com/" target="_blank" rel="noopener noreferrer">
                          code.visualstudio.com
                        </a>{" "}
                        dan{" "}
                        <a href="https://nodejs.org/" target="_blank" rel="noopener noreferrer">
                          nodejs.org
                        </a>.
                      </li>
                    </ul>

                    <h4>Opsi B: Instalasi Cepat via Terminal PowerShell (winget)</h4>
                    <p>Buka <strong>PowerShell</strong> lalu jalankan perintah berikut (tutup dan buka ulang PowerShell setelah selesai agar PATH terbaca):</p>
                    <CodeBlock language="bash" filename="PowerShell (Windows - winget)">{`# 1. Pasang Python 3.12, Git, dan VS Code
winget install -e --id Python.Python.3.12
winget install -e --id Git.Git
winget install -e --id Microsoft.VisualStudioCode

# 2. Pasang PostgreSQL 16 (atau pilih Docker.DockerDesktop jika memakai container)
winget install -e --id PostgreSQL.PostgreSQL.16

# 3. (Opsional untuk Bonus React) Pasang Node.js LTS
winget install -e --id OpenJS.NodeJS.LTS`}</CodeBlock>
                    <p className="m7-os-note">
                      Catatan PATH <code>psql</code> di Windows: jika <code>psql --version</code> belum dikenali setelah instalasi PostgreSQL, tambahkan <code>C:\Program Files\PostgreSQL\16\bin</code> (sesuaikan nomor versi) ke <em>Environment Variables &gt; Path</em> lalu buka ulang PowerShell.
                    </p>
                  </div>
                ),
              },
            ]}
          />

          {calloutCheckpoint(
            "Persiapan",
            "Verifikasi Seluruh Perangkat Lunak Sebelum Mulai Praktikum",
            <div>
              <p>Buka jendela terminal baru setelah selesai instalasi, lalu pastikan seluruh perintah berikut menampilkan nomor versi tanpa error:</p>
              <OsCommandTabs
                groupId="step-0-verify"
                tabs={[
                  {
                    id: "unix",
                    label: "macOS / Linux",
                    filename: "Terminal (macOS/Linux)",
                    code: `python3 --version   # Target: Python 3.10.x - 3.13.x
pip3 --version
git --version
psql --version      # Atau jalankan: docker --version
node --version      # Opsional (Bonus React), target: v20.x / v22.x`,
                  },
                  {
                    id: "windows",
                    label: "Windows (PowerShell / CMD)",
                    filename: "PowerShell (Windows)",
                    code: `python --version    # Target: Python 3.10.x - 3.13.x
pip --version
git --version
psql --version      # Atau jalankan: docker --version
node --version      # Opsional (Bonus React), target: v20.x / v22.x`,
                  },
                ]}
              />
            </div>
          )}

          <h3>Daftar Dependensi Proyek</h3>
          <p>Berikut daftar paket beserta rentang versi yang kompatibel dengan Python 3.9 sampai 3.13 pada proyek backend Modul 7:</p>
          <CodeBlock language="ini" filename="requirements.txt">{`# Web Framework
pyramid>=2.0.2
pyramid-debugtoolbar>=4.12
waitress>=3.0.0

# Database
sqlalchemy>=2.0.31
psycopg2-binary>=2.9.10
alembic>=1.13.0

# Schema Validation
marshmallow>=3.19.0,<4.0.0

# Development Tools
pytest>=7.4.0
webtest>=3.0.0

# Utility
python-dotenv>=1.0.0`}</CodeBlock>
        </section>
      )}

      {!subId && (
        <section id="hands-on-practice">
          <h2>Studi Kasus Hands-On: REST API Manajemen Produk</h2>
          <p>
            Ikuti 8 langkah praktikum berikut secara berurutan. Anda dapat mencentang setiap langkah setelah berhasil dijalankan; progres tersimpan otomatis di browser Anda.
          </p>
          <Modul7ProgressSummary />
        </section>
      )}

      {showSection("langkah-1") && (
        <section>
          <StepHeader stepId="langkah-1" title="Langkah 1: Persiapan Lingkungan" />
          <p>
            Kita mulai dengan membuat folder kerja, menyiapkan <em>virtual environment</em> agar paket Python terisolasi, lalu men-generate struktur proyek Pyramid SQLAlchemy menggunakan <code>cookiecutter</code>.
          </p>

          <h4>1.1 Membuat Virtual Environment &amp; Menginstal Cookiecutter</h4>
          <p>Pilih tab sesuai sistem operasi yang Anda gunakan:</p>
          <OsCommandTabs
            groupId="step-1-venv"
            tabs={[
              {
                id: "unix",
                label: "macOS / Linux",
                filename: "Terminal (macOS/Linux)",
                code: `# Buat direktori proyek
mkdir products-api
cd products-api

# Buat virtual environment
python -m venv venv

# Aktifkan virtual environment (macOS/Linux)
source venv/bin/activate

# Instal cookiecutter untuk scaffold proyek
pip install cookiecutter`,
                note: "Jika perintah python tidak ditemukan di macOS/Linux, gunakan python3 -m venv venv.",
              },
              {
                id: "windows",
                label: "Windows (CMD / PowerShell)",
                filename: "Terminal (Windows)",
                code: `# Buat direktori proyek
mkdir products-api
cd products-api

# Buat virtual environment
python -m venv venv

# Aktifkan virtual environment (Windows)
venv\\Scripts\\activate

# Instal cookiecutter untuk scaffold proyek
pip install cookiecutter`,
                note: "Di PowerShell, jika aktivasi diblokir policy, jalankan: Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser.",
              },
            ]}
          />

          <h4>1.2 Membuat Scaffold Proyek Pyramid</h4>
          <p>
            Jalankan generator template resmi Pyramid dan masukkan nilai konfigurasi persis seperti pada komentar di bawah:
          </p>
          <CodeBlock language="bash" filename="Terminal">{`cookiecutter gh:Pylons/pyramid-cookiecutter-starter

# Jawab pertanyaan scaffold sebagai berikut:
# project_name: ProductsAPI
# repo_name: products_api
# Select template_language: 1 (jinja2)
# Select backend: 2 (sqlalchemy)`}</CodeBlock>

          {calloutInfo(
            "Mengapa Menggunakan Underscore (products_api & products_api_db), Bukan Tanda Hubung (-)?",
            <p>
              Pada Python, tanda hubung (<code>-</code>) di dalam nama paket dianggap sebagai operator pengurangan sehingga <code>import products-api</code> akan memicu <code>SyntaxError</code>. Hal yang sama terjadi pada PostgreSQL saat menjalankan <code>CREATE DATABASE products-api_db;</code> tanpa tanda kutip ganda. Karena itu kita menggunakan <code>products_api</code> untuk nama paket Python dan <code>products_api_db</code> untuk nama database.
            </p>
          )}

          <h4>1.3 Struktur Folder yang Dihasilkan</h4>
          <p>Setelah cookiecutter selesai, periksa bahwa struktur folder Anda sesuai dengan pohon direktori berikut:</p>
          <CodeBlock language="text" filename="Struktur Proyek">{`products_api/
├── CHANGES.txt
├── MANIFEST.in
├── README.txt
├── development.ini
├── production.ini
├── pytest.ini
├── setup.py
└── products_api/
    ├── __init__.py
    ├── alembic/
    │   ├── env.py
    │   ├── README
    │   ├── script.py.mako
    │   └── versions/
    ├── models/
    │   ├── __init__.py
    │   ├── meta.py
    │   └── mymodel.py
    ├── routes.py
    ├── scripts/
    │   ├── __init__.py
    │   └── initialize_db.py
    ├── static/
    ├── templates/
    └── views/
        ├── __init__.py
        ├── default.py
        └── notfound.py`}</CodeBlock>

          <h4>1.4 Instalasi Dependensi Proyek</h4>
          <p>Masuk ke direktori hasil scaffold <code>products_api</code> dan instal paket aplikasi beserta pustaka tambahannya:</p>
          <CodeBlock language="bash" filename="Terminal">{`cd products_api
pip install -e ".[testing]"

# Instal paket tambahan yang kompatibel dengan Python 3.9 - 3.13
pip install "sqlalchemy>=2.0.31" "psycopg2-binary>=2.9.10" python-dotenv "marshmallow>=3.19.0,<4.0.0"`}</CodeBlock>

          {stepRecap(
            "Langkah 1: Persiapan Lingkungan",
            <ul style={{ margin: "0.25rem 0 0 1rem" }}>
              <li>Membuat ruang kerja proyek terisolasi menggunakan Python <code>venv</code> agar pustaka tidak bentrok dengan paket global.</li>
              <li>Men-generate struktur proyek Pyramid ber-backend SQLAlchemy dan Alembic melalui <code>cookiecutter</code> dengan nama paket aman <code>products_api</code>.</li>
              <li>Mendaftarkan proyek dalam mode editable (<code>pip install -e &quot;.[testing]&quot;</code>) serta memasang SQLAlchemy, driver PostgreSQL (<code>psycopg2-binary</code>), pembaca file <code>.env</code> (<code>python-dotenv</code>), dan pustaka validasi <code>marshmallow</code> versi 3.</li>
            </ul>
          )}
        </section>
      )}

      {showSection("langkah-2") && (
        <section>
          <StepHeader stepId="langkah-2" title="Langkah 2: Konfigurasi Database" />
          <p>
            Sekarang kita memisahkan kredensial basis data ke file <code>.env</code>, menyambungkan aplikasi Pyramid dan Alembic agar membaca konfigurasi tersebut, serta menambahkan konfigurasi CORS sejak awal agar API siap diakses oleh frontend React.
          </p>

          <h4>2.1 Membuat File <code>.env</code></h4>
          <p>Buat file baru bernama <code>.env</code> di root folder <code>products_api/</code> (sejajar dengan <code>development.ini</code>):</p>
          <CodeBlock language="ini" filename=".env">{`# Konfigurasi Database
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost
DB_PORT=5432
DB_NAME=products_api_db

# Konfigurasi Aplikasi
APP_SECRET=supersecretkey
DEBUG=true`}</CodeBlock>

          <h4>2.2 Memperbarui Entry Point <code>products_api/__init__.py</code></h4>
          <p>
            Ganti isi <code>products_api/__init__.py</code> agar membaca URL PostgreSQL dari <code>.env</code> melalui helper aman <code>get_database_url()</code> saat menjalankan <code>development.ini</code>/<code>production.ini</code>, namun tetap mempertahankan konfigurasi SQLite milik <code>testing.ini</code> (<code>testing.sqlite</code> / <code>:memory:</code> / <code>dbengine</code>) saat <code>pytest</code> berjalan. Handler <code>OPTIONS</code> akan ditemukan otomatis oleh <code>config.scan()</code> setelah <code>views/cors.py</code> dibuat pada Langkah 7:
          </p>
          <CodeBlock language="python" filename="products_api/__init__.py">{`import os
from pyramid.config import Configurator
from pyramid.events import NewResponse
from pyramid.renderers import JSON
from .models import get_database_url


def add_cors_headers_response_callback(event):
    """Menambahkan header CORS pada setiap HTTP response."""
    event.response.headers.update({
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, GET, DELETE, PUT, OPTIONS',
        'Access-Control-Allow-Headers': 'Origin, Content-Type, Accept, Authorization',
        'Access-Control-Max-Age': '1728000',
    })


def _is_testing_env(global_config, settings):
    ini_file = os.path.basename(str((global_config or {}).get('__file__', '')))
    current_url = str(settings.get('sqlalchemy.url', ''))
    return (
        'dbengine' in settings
        or ini_file == 'testing.ini'
        or 'testing.sqlite' in current_url
        or ':memory:' in current_url
    )


def main(global_config, **settings):
    """This function returns a Pyramid WSGI application."""
    # Jangan timpa koneksi SQLite milik testing.ini / pytest dengan PostgreSQL .env
    if not _is_testing_env(global_config, settings):
        settings['sqlalchemy.url'] = get_database_url()

    with Configurator(settings=settings) as config:
        # Konfigurasi JSON renderer dan CORS
        config.add_renderer('json', JSON(indent=4))
        config.add_subscriber(add_cors_headers_response_callback, NewResponse)
        config.add_route('cors', '/{path:.*}', request_method='OPTIONS')

        # Konfigurasi model, template, dan routes
        config.include('.models')
        config.include('pyramid_jinja2')
        config.include('.routes')
        config.scan()

    return config.make_wsgi_app()`}</CodeBlock>

          <h4>2.3 Membuat Database PostgreSQL</h4>
          <p>
            Buat database <code>products_api_db</code> melalui terminal <code>psql</code> (jika PostgreSQL sudah terpasang lokal) atau jalankan container PostgreSQL menggunakan Docker. Pilih tab sesuai sistem operasi Anda:
          </p>
          <OsCommandTabs
            groupId="step-2-postgres"
            tabs={[
              {
                id: "unix",
                label: "macOS / Linux",
                filename: "Terminal (macOS/Linux)",
                code: `# 1. Via Terminal psql (PostgreSQL lokal)
# Linux (Ubuntu/Debian): gunakan "sudo -u postgres psql" jika kena error peer auth
# macOS (Homebrew/Postgres.app): jika role postgres belum ada, jalankan "psql postgres" dulu
psql -U postgres -h localhost
CREATE DATABASE products_api_db;
\\l
\\q

# 2. Alternatif menggunakan Docker (direkomendasikan agar seragam lintas OS)
docker run --name pg-products-api \\
  -e POSTGRES_USER=postgres \\
  -e POSTGRES_PASSWORD=postgres \\
  -e POSTGRES_DB=products_api_db \\
  -p 5432:5432 -d postgres:15`,
                note: "Di macOS jika muncul error 'role \"postgres\" does not exist', masuk lewat 'psql postgres' lalu jalankan: CREATE ROLE postgres WITH SUPERUSER LOGIN PASSWORD 'postgres';",
              },
              {
                id: "windows",
                label: "Windows (PowerShell / CMD)",
                filename: "Terminal (Windows)",
                code: `# 1. Via Terminal psql (pastikan bin PostgreSQL ada di PATH)
psql -U postgres -h localhost
CREATE DATABASE products_api_db;
\\l
\\q

# 2. Alternatif menggunakan Docker (satu baris, aman di PowerShell maupun CMD)
docker run --name pg-products-api -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=products_api_db -p 5432:5432 -d postgres:15`,
                note: "Gunakan Docker satu baris tanpa backslash (\\) agar tidak error sintaks di PowerShell maupun Command Prompt.",
              },
            ]}
          />

          <h4>2.4 Mengonfigurasi <code>products_api/alembic/env.py</code></h4>
          <p>
            Template bawaan <code>pyramid-cookiecutter-starter</code> membaca pengaturan database dari <code>get_appsettings(config.config_file_name)</code>. Perbarui <code>products_api/alembic/env.py</code> agar menimpa <code>settings[&apos;sqlalchemy.url&apos;]</code> dengan <code>get_database_url()</code> saat memakai <code>development.ini</code>/<code>production.ini</code>, namun <strong>tetap memakai URL SQLite milik <code>testing.ini</code></strong> saat <code>pytest</code> menjalankan <code>alembic.command.stamp</code> dan <code>upgrade</code> sehingga database PostgreSQL development tidak ikut terganggu:
          </p>
          <CodeBlock language="python" filename="products_api/alembic/env.py">{`import os
from alembic import context
from pyramid.paster import get_appsettings, setup_logging
from sqlalchemy import engine_from_config

from products_api.models import get_database_url
from products_api.models.meta import Base

config = context.config
if config.config_file_name:
    setup_logging(config.config_file_name)
target_metadata = Base.metadata


def _resolve_sqlalchemy_url(config_file_name, settings):
    current_url = str(settings.get('sqlalchemy.url', ''))
    is_testing = (
        os.path.basename(config_file_name or '') == 'testing.ini'
        or 'testing.sqlite' in current_url
        or ':memory:' in current_url
    )
    if is_testing:
        return current_url
    return get_database_url()


def run_migrations_offline():
    settings = get_appsettings(config.config_file_name)
    url = _resolve_sqlalchemy_url(config.config_file_name, settings)
    context.configure(url=url, target_metadata=target_metadata, literal_binds=True)
    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online():
    settings = get_appsettings(config.config_file_name)
    settings['sqlalchemy.url'] = _resolve_sqlalchemy_url(
        config.config_file_name, settings
    )
    connectable = engine_from_config(settings, prefix='sqlalchemy.')

    with connectable.connect() as connection:
        context.configure(connection=connection, target_metadata=target_metadata)
        with context.begin_transaction():
            context.run_migrations()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()`}</CodeBlock>

          {calloutTroubleshooting(
            "Koneksi PostgreSQL, Port 5432, dan Alembic .env",
            <ul style={{ margin: "0.25rem 0 0 1rem" }}>
              <li>
                <strong><code>psycopg2.OperationalError</code> / gagal koneksi:</strong> Pastikan service PostgreSQL sudah berjalan dan nilai <code>DB_USER</code>, <code>DB_PASSWORD</code>, serta <code>DB_NAME</code> di file <code>.env</code> cocok dengan akun PostgreSQL Anda.
              </li>
              <li>
                <strong>Port 5432 bentrok saat menjalankan Docker:</strong> Artinya PostgreSQL lokal sudah memakai port 5432. Hentikan service lokal, atau ubah port mapping Docker menjadi <code>-p 5433:5432</code> dan set <code>DB_PORT=5433</code> di <code>.env</code>.
              </li>
              <li>
                <strong>Alembic tetap memakai SQLite saat menjalankan <code>development.ini</code>:</strong> Pastikan <code>run_migrations_online()</code> di <code>products_api/alembic/env.py</code> memanggil <code>_resolve_sqlalchemy_url(...)</code> dan file <code>.env</code> berada di folder root yang sama dengan <code>development.ini</code>.
              </li>
            </ul>
          )}

          {calloutCheckpoint(
            "Langkah 2",
            "Verifikasi Database PostgreSQL & Konfigurasi .env",
            <div>
              <p>Pastikan database <code>products_api_db</code> sudah tercatat di server PostgreSQL dan dapat diakses:</p>
              <CodeBlock language="bash" filename="Terminal">{`psql -U postgres -h localhost -d products_api_db -c "SELECT current_database();"`}</CodeBlock>
              <p style={{ marginTop: "0.5rem" }}>
                Output terminal yang diharapkan menampilkan satu baris berisi <code>products_api_db</code> tanpa error autentikasi.
              </p>
            </div>
          )}

          {stepRecap(
            "Langkah 2: Konfigurasi Database",
            <ul style={{ margin: "0.25rem 0 0 1rem" }}>
              <li>Menyimpan kredensial PostgreSQL secara terpisah di file <code>.env</code> agar tidak ter-hardcode di kode sumber.</li>
              <li>Mengatur <code>products_api/__init__.py</code> agar memuat URL PostgreSQL dari <code>.env</code> untuk development/production tanpa menimpa SQLite milik <code>testing.ini</code> (<code>testing.sqlite</code> / <code>dbengine</code>), serta mendaftarkan JSON renderer dan header CORS.</li>
              <li>Membuat database fisik <code>products_api_db</code> di PostgreSQL dan memastikan <code>alembic/env.py</code> memilih PostgreSQL untuk <code>development.ini</code> sekaligus menjaga migrasi <code>pytest</code> tetap terisolasi pada <code>testing.ini</code>.</li>
            </ul>
          )}
        </section>
      )}

      {showSection("langkah-3") && (
        <section>
          <StepHeader stepId="langkah-3" title="Langkah 3: Pembuatan Model Data" />
          <p>
            Pada langkah ini kita mendefinisikan struktur metadata SQLAlchemy dengan konvensi penamaan constraint untuk Alembic, membuat class induk abstrak <code>BaseModel</code>, lalu menurunkan model <code>Product</code> dan mendaftarkannya ke session factory Pyramid.
          </p>

          <h4>3.1 Metadata &amp; Naming Convention (<code>products_api/models/meta.py</code>)</h4>
          <p>Pastikan file <code>products_api/models/meta.py</code> berisi kode berikut:</p>
          <CodeBlock language="python" filename="products_api/models/meta.py">{`from sqlalchemy.orm import declarative_base
from sqlalchemy.schema import MetaData

# Recommended naming convention used by Alembic
NAMING_CONVENTION = {
    "ix": "ix_%(column_0_label)s",
    "uq": "uq_%(table_name)s_%(column_0_name)s",
    "ck": "ck_%(table_name)s_%(constraint_name)s",
    "fk": "fk_%(table_name)s_%(column_0_name)s_%(referred_table_name)s",
    "pk": "pk_%(table_name)s",
}

metadata = MetaData(naming_convention=NAMING_CONVENTION)
Base = declarative_base(metadata=metadata)`}</CodeBlock>

          <h4>3.2 Base Model Abstrak (<code>products_api/models/base.py</code>)</h4>
          <p>
            Buat file baru <code>products_api/models/base.py</code> agar seluruh model di proyek otomatis mewarisi kolom <code>id</code>, <code>created_at</code>, dan <code>updated_at</code> dengan timestamp UTC modern (bebas warning depresiasi di Python 3.12+):
          </p>
          <CodeBlock language="python" filename="products_api/models/base.py">{`from datetime import datetime, timezone
from sqlalchemy import Column, DateTime, Integer
from .meta import Base


def utc_now():
    return datetime.now(timezone.utc)


class BaseModel(Base):
    """Base model class for all models."""
    __abstract__ = True

    id = Column(Integer, primary_key=True, autoincrement=True)
    created_at = Column(DateTime, default=utc_now)
    updated_at = Column(DateTime, default=utc_now, onupdate=utc_now)`}</CodeBlock>

          <h4>3.3 Model Product (<code>products_api/models/product.py</code>)</h4>
          <p>Buat file baru <code>products_api/models/product.py</code> untuk mendefinisikan tabel <code>products</code>:</p>
          <CodeBlock language="python" filename="products_api/models/product.py">{`from sqlalchemy import Column, String, Float, Text, Boolean
from .base import BaseModel


class Product(BaseModel):
    """Model for products."""
    __tablename__ = 'products'

    name = Column(String(100), nullable=False, index=True)
    description = Column(Text, nullable=True)
    price = Column(Float, nullable=False)
    sku = Column(String(50), unique=True, nullable=False)
    is_active = Column(Boolean, default=True)

    def __repr__(self):
        return f"<Product(name='{self.name}', sku='{self.sku}')>"`}</CodeBlock>

          <h4>3.4 Registrasi Model, Helper URL Database &amp; Session Factory (<code>products_api/models/__init__.py</code>)</h4>
          <p>
            Perbarui <code>products_api/models/__init__.py</code> agar model <code>Product</code> diimpor sebelum <code>configure_mappers()</code>, menyediakan helper <code>get_database_url()</code> berbasis <code>URL.create</code> (aman untuk password dengan karakter khusus seperti <code>@</code> atau <code>#</code>), mendukung injeksi <code>dbengine</code> dari <code>tests/conftest.py</code> saat testing, serta menyuntikkan <code>request.dbsession</code> di setiap request HTTP:
          </p>
          <CodeBlock language="python" filename="products_api/models/__init__.py">{`import os
from dotenv import load_dotenv
from sqlalchemy import engine_from_config
from sqlalchemy.engine import URL
from sqlalchemy.orm import sessionmaker, configure_mappers
import zope.sqlalchemy

# Import models to register them with SQLAlchemy
from .product import Product  # noqa: F401

# Run configure_mappers after defining all models
configure_mappers()


def get_database_url() -> str:
    """Build PostgreSQL connection URL safely from .env variables."""
    load_dotenv()
    url = URL.create(
        drivername='postgresql',
        username=os.getenv('DB_USER', 'postgres'),
        password=os.getenv('DB_PASSWORD', 'postgres'),
        host=os.getenv('DB_HOST', 'localhost'),
        port=int(os.getenv('DB_PORT', '5432')),
        database=os.getenv('DB_NAME', 'products_api_db'),
    )
    return url.render_as_string(hide_password=False)


def get_engine(settings, prefix='sqlalchemy.'):
    return engine_from_config(settings, prefix)


def get_session_factory(engine):
    factory = sessionmaker()
    factory.configure(bind=engine)
    return factory


def get_tm_session(session_factory, transaction_manager):
    """Get a sqlalchemy session managed by the transaction manager."""
    dbsession = session_factory()
    zope.sqlalchemy.register(dbsession, transaction_manager=transaction_manager)
    return dbsession


def includeme(config):
    """Initialize the model for a Pyramid app."""
    settings = config.get_settings()
    settings['tm.manager_hook'] = 'pyramid_tm.explicit_manager'

    config.include('pyramid_tm')
    config.include('pyramid_retry')

    # Gunakan dbengine yang disuntikkan oleh tests/conftest.py saat pytest berjalan
    engine = settings.get('dbengine') or get_engine(settings)
    session_factory = get_session_factory(engine)
    config.registry['dbsession_factory'] = session_factory

    config.add_request_method(
        lambda r: get_tm_session(session_factory, r.tm),
        'dbsession',
        reify=True,
    )`}</CodeBlock>

          {calloutInfo(
            "Bersihkan File Contoh Bawaan Cookiecutter",
            <p>
              Karena kita mengganti model contoh <code>MyModel</code> dengan <code>Product</code>, hapus file bawaan <code>products_api/models/mymodel.py</code> dan ubah <code>products_api/views/default.py</code> agar tidak lagi mengakses <code>models.MyModel</code> (cukup kembalikan <code>{`{'status': 'ok', 'service': 'ProductsAPI'}`}</code> dengan <code>renderer=&apos;json&apos;</code>). Langkah ini mencegah error <code>AttributeError</code> saat <code>pytest</code> atau halaman <code>/</code> dijalankan.
            </p>
          )}

          {stepRecap(
            "Langkah 3: Pembuatan Model Data",
            <ul style={{ margin: "0.25rem 0 0 1rem" }}>
              <li>Menetapkan konvensi penamaan index dan constraint (<code>NAMING_CONVENTION</code>) di <code>models/meta.py</code> agar migrasi Alembic konsisten dan mudah di-rollback.</li>
              <li>Membuat class abstrak <code>BaseModel</code> yang menyediakan primary key <code>id</code> serta timestamp otomatis <code>created_at</code> dan <code>updated_at</code> untuk seluruh model.</li>
              <li>Mendefinisikan entitas <code>Product</code> dengan kolom terindeks (<code>name</code>), kolom unik (<code>sku</code>), dan penanda status aktif (<code>is_active</code>) untuk mendukung <em>soft delete</em>.</li>
              <li>Mendaftarkan <code>Product</code> di <code>models/__init__.py</code> serta menyuntikkan <code>request.dbsession</code> bertipe transaksi otomatis pada setiap request Pyramid.</li>
            </ul>
          )}
        </section>
      )}

      {showSection("langkah-4") && (
        <section>
          <StepHeader stepId="langkah-4" title="Langkah 4: Migrasi Database dengan Alembic & Seeding Data Awal" />
          <p>
            Setelah model ORM selesai ditulis, kita gunakan Alembic untuk mendeteksi skema model secara otomatis, membentuk tabel fisik <code>products</code> di PostgreSQL, lalu mengisi data awal (<em>seeding</em>).
          </p>

          <h4>4.1 Membuat &amp; Menerapkan Migrasi Alembic</h4>
          <p>Pastikan posisi terminal berada di root folder proyek (sejajar dengan <code>development.ini</code>), lalu jalankan:</p>
          <CodeBlock language="bash" filename="Terminal">{`# 1. Buat file migrasi awal secara otomatis
alembic -c development.ini revision --autogenerate -m "Create product model"

# 2. Terapkan migrasi ke database PostgreSQL
alembic -c development.ini upgrade head

# 3. Verifikasi tabel products sudah terbentuk
psql -U postgres -h localhost -d products_api_db -c "\\dt"`}</CodeBlock>

          <h4>4.2 Contoh File Migrasi yang Dihasilkan</h4>
          <p>
            Periksa folder <code>products_api/alembic/versions/</code>. File revisi yang dibuat oleh Alembic akan memiliki struktur seperti contoh berikut (dengan ID revisi yang dihasilkan secara unik):
          </p>
          <CodeBlock language="python" filename="products_api/alembic/versions/1234_create_product_model.py">{`"""Create product model

Revision ID: 1234
Revises:
Create Date: 2023-01-01 00:00:00.000000
"""
from alembic import op
import sqlalchemy as sa

revision = '1234'
down_revision = None
branch_labels = None
depends_on = None


def upgrade():
    op.create_table(
        'products',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('created_at', sa.DateTime(), nullable=True),
        sa.Column('updated_at', sa.DateTime(), nullable=True),
        sa.Column('name', sa.String(length=100), nullable=False),
        sa.Column('description', sa.Text(), nullable=True),
        sa.Column('price', sa.Float(), nullable=False),
        sa.Column('sku', sa.String(length=50), nullable=False),
        sa.Column('is_active', sa.Boolean(), nullable=True),
        sa.PrimaryKeyConstraint('id', name=op.f('pk_products')),
        sa.UniqueConstraint('sku', name=op.f('uq_products_sku')),
    )
    op.create_index(op.f('ix_products_name'), 'products', ['name'], unique=False)


def downgrade():
    op.drop_index(op.f('ix_products_name'), table_name='products')
    op.drop_table('products')`}</CodeBlock>

          <h4>4.3 Membuat Script Seeding Data Awal (<code>products_api/scripts/initialize_db.py</code>)</h4>
          <p>Perbarui isi <code>products_api/scripts/initialize_db.py</code> untuk menambahkan 2 produk contoh ke tabel <code>products</code> secara idempoten (aman jika dijalankan lebih dari sekali tanpa error duplikat SKU):</p>
          <CodeBlock language="python" filename="products_api/scripts/initialize_db.py">{`import transaction
from pyramid.paster import get_appsettings, setup_logging
from sqlalchemy import engine_from_config

from ..models import get_database_url, get_session_factory, get_tm_session
from ..models.product import Product


def main():
    config_uri = 'development.ini'
    setup_logging(config_uri)
    settings = get_appsettings(config_uri)
    settings['sqlalchemy.url'] = get_database_url()

    engine = engine_from_config(settings, 'sqlalchemy.')
    session_factory = get_session_factory(engine)

    with transaction.manager:
        dbsession = get_tm_session(session_factory, transaction.manager)
        seed_products = [
            Product(
                name='Laptop Premium',
                description='High performance laptop',
                price=1299.99,
                sku='LP1001',
                is_active=True,
            ),
            Product(
                name='Smartphone Pro',
                description='Latest model smartphone',
                price=899.99,
                sku='SP2002',
                is_active=True,
            ),
        ]
        for item in seed_products:
            if not dbsession.query(Product).filter_by(sku=item.sku).first():
                dbsession.add(item)


if __name__ == '__main__':
    main()`}</CodeBlock>

          <h4>4.4 Menjalankan Script Seeding</h4>
          <CodeBlock language="bash" filename="Terminal">{`python -m products_api.scripts.initialize_db`}</CodeBlock>

          {calloutCheckpoint(
            "Langkah 4",
            "Verifikasi Tabel & Data Awal di PostgreSQL",
            <div>
              <p>Jalankan query berikut untuk memastikan tabel <code>products</code> beserta 2 data seeding sudah tersimpan:</p>
              <CodeBlock language="bash" filename="Terminal">{`psql -U postgres -h localhost -d products_api_db -c "\\dt"
psql -U postgres -h localhost -d products_api_db -c "SELECT id, name, sku, price, is_active FROM products;"`}</CodeBlock>
              <p style={{ marginTop: "0.5rem" }}>
                Output <code>\dt</code> harus menampilkan tabel <code>alembic_version</code> dan <code>products</code>, sementara hasil <code>SELECT</code> menampilkan 2 baris: <strong>Laptop Premium (LP1001)</strong> dan <strong>Smartphone Pro (SP2002)</strong>.
              </p>
            </div>
          )}

          {stepRecap(
            "Langkah 4: Migrasi Alembic & Seeding Data Awal",
            <ul style={{ margin: "0.25rem 0 0 1rem" }}>
              <li>Menghasilkan skrip revisi migrasi secara otomatis dari definisi model SQLAlchemy melalui <code>alembic revision --autogenerate</code>.</li>
              <li>Menerapkan perubahan DDL ke PostgreSQL dengan <code>alembic upgrade head</code> sehingga tabel <code>products</code>, primary key, unique constraint <code>sku</code>, dan index <code>name</code> tercipta rapi.</li>
              <li>Menyusun dan menjalankan script <code>initialize_db.py</code> di dalam blok <code>transaction.manager</code> untuk menyisipkan data contoh yang siap dipakai saat pengujian API.</li>
            </ul>
          )}
        </section>
      )}

      {showSection("langkah-5") && (
        <section>
          <StepHeader stepId="langkah-5" title="Langkah 5: Pembuatan Schema Validasi (Marshmallow)" />
          <p>
            Sebelum data dari HTTP request masuk ke database, kita perlu memvalidasi tipe data, panjang teks, rentang harga, dan memisahkan field <em>read-only</em> (<code>dump_only=True</code>) menggunakan <strong>Marshmallow</strong>.
          </p>

          <h4>5.1 Membuat Direktori <code>products_api/schemas/</code></h4>
          <OsCommandTabs
            groupId="step-5-schemas"
            tabs={[
              {
                id: "unix",
                label: "macOS / Linux",
                filename: "Terminal (macOS/Linux)",
                code: `# macOS/Linux
mkdir -p products_api/schemas
touch products_api/schemas/__init__.py
touch products_api/schemas/product.py`,
              },
              {
                id: "windows",
                label: "Windows (PowerShell)",
                filename: "PowerShell (Windows)",
                code: `# Windows (PowerShell)
New-Item -ItemType Directory -Force -Path products_api/schemas
New-Item -ItemType File -Force -Path products_api/schemas/__init__.py, products_api/schemas/product.py`,
                note: "Perintah New-Item khusus PowerShell. Jika memakai CMD atau ingin cara paling mudah di semua OS, buat folder dan file langsung lewat Explorer VS Code.",
              },
            ]}
          />

          <h4>5.2 Menulis Schema Produk (<code>products_api/schemas/product.py</code>)</h4>
          <p>Isi <code>products_api/schemas/product.py</code> dengan tiga schema: <code>ProductSchema</code> (serialisasi &amp; validasi lengkap), <code>ProductCreateSchema</code> (untuk POST), dan <code>ProductUpdateSchema</code> (untuk PUT parsial tanpa mengubah SKU):</p>
          <CodeBlock language="python" filename="products_api/schemas/product.py">{`from marshmallow import Schema, fields, validate


class ProductSchema(Schema):
    """Schema for product data validation."""
    id = fields.Integer(dump_only=True)
    name = fields.String(required=True, validate=validate.Length(min=2, max=100))
    description = fields.String(validate=validate.Length(max=500), allow_none=True)
    price = fields.Float(required=True, validate=validate.Range(min=0.01))
    sku = fields.String(required=True, validate=validate.Length(min=5, max=50))
    is_active = fields.Boolean()
    created_at = fields.DateTime(dump_only=True)
    updated_at = fields.DateTime(dump_only=True)


class ProductCreateSchema(ProductSchema):
    """Schema for product creation (without read-only fields)."""
    pass


class ProductUpdateSchema(Schema):
    """Schema for product updates (only updatable fields)."""
    name = fields.String(validate=validate.Length(min=2, max=100))
    description = fields.String(validate=validate.Length(max=500), allow_none=True)
    price = fields.Float(validate=validate.Range(min=0.01))
    is_active = fields.Boolean()`}</CodeBlock>

          {calloutInfo(
            "Registrasi di products_api/schemas/__init__.py & Peran dump_only=True",
            <p>
              File <code>products_api/schemas/__init__.py</code> menandai folder <code>schemas</code> sebagai Python package agar dapat diimpor oleh <code>views/product.py</code>. Sementara opsi <code>dump_only=True</code> pada <code>id</code>, <code>created_at</code>, dan <code>updated_at</code> memastikan field tersebut hanya muncul saat serialisasi respons JSON (<code>dump</code>) dan tidak dapat dimanipulasi dari input klien (<code>load</code>).
            </p>
          )}

          {stepRecap(
            "Langkah 5: Pembuatan Schema Validasi (Marshmallow)",
            <ul style={{ margin: "0.25rem 0 0 1rem" }}>
              <li>Membuat package baru <code>products_api/schemas/</code> untuk memusatkan seluruh aturan validasi dan serialisasi JSON.</li>
              <li>Mendefinisikan batasan input yang ketat: <code>name</code> (2 sampai 100 karakter), <code>price</code> minimal 0.01, <code>sku</code> (5 sampai 50 karakter), dan <code>description</code> maksimal 500 karakter yang boleh bernilai <code>null</code>.</li>
              <li>Memisahkan <code>ProductUpdateSchema</code> dari <code>ProductCreateSchema</code> sehingga operasi PUT bersifat parsial dan mencegah perubahan <code>sku</code> setelah produk dibuat.</li>
            </ul>
          )}
        </section>
      )}

      {showSection("langkah-6") && (
        <section>
          <StepHeader stepId="langkah-6" title="Langkah 6: Implementasi Service Layer" />
          <p>
            Daripada menulis query SQLAlchemy langsung di dalam endpoint (<em>views</em>), kita membuat <strong>Service Layer</strong> (<code>ProductService</code>) untuk mengenkapsulasi seluruh operasi baca, tambah, ubah, dan <em>soft delete</em> produk.
          </p>

          <h4>6.1 Membuat Direktori <code>products_api/services/</code></h4>
          <OsCommandTabs
            groupId="step-6-services"
            tabs={[
              {
                id: "unix",
                label: "macOS / Linux",
                filename: "Terminal (macOS/Linux)",
                code: `# macOS/Linux
mkdir -p products_api/services
touch products_api/services/__init__.py
touch products_api/services/product.py`,
              },
              {
                id: "windows",
                label: "Windows (PowerShell)",
                filename: "PowerShell (Windows)",
                code: `# Windows (PowerShell)
New-Item -ItemType Directory -Force -Path products_api/services
New-Item -ItemType File -Force -Path products_api/services/__init__.py, products_api/services/product.py`,
                note: "Perintah New-Item khusus PowerShell. Jika memakai CMD atau ingin cara paling mudah di semua OS, buat folder dan file langsung lewat Explorer VS Code.",
              },
            ]}
          />

          <h4>6.2 Menulis Logika Bisnis Produk (<code>products_api/services/product.py</code>)</h4>
          <CodeBlock language="python" filename="products_api/services/product.py">{`from typing import List, Optional
from ..models.product import Product


class ProductService:
    """Service for product operations."""

    @staticmethod
    def get_all_products(dbsession) -> List[Product]:
        """Get all active products."""
        return dbsession.query(Product).filter(Product.is_active == True).all()

    @staticmethod
    def get_product_by_id(dbsession, product_id: int) -> Optional[Product]:
        """Get product by ID."""
        return dbsession.get(Product, product_id)

    @staticmethod
    def get_product_by_sku(dbsession, sku: str) -> Optional[Product]:
        """Get product by SKU."""
        return dbsession.query(Product).filter(Product.sku == sku).first()

    @staticmethod
    def create_product(dbsession, product_data: dict) -> Product:
        """Create a new product."""
        product = Product(**product_data)
        dbsession.add(product)
        dbsession.flush()
        return product

    @staticmethod
    def update_product(dbsession, product: Product, update_data: dict) -> Product:
        """Update existing product."""
        for field, value in update_data.items():
            setattr(product, field, value)
        dbsession.add(product)
        dbsession.flush()
        return product

    @staticmethod
    def delete_product(dbsession, product: Product) -> None:
        """Soft delete a product."""
        product.is_active = False
        dbsession.add(product)
        dbsession.flush()`}</CodeBlock>

          {calloutInfo(
            "Konsep Soft Delete & Peran dbsession.flush()",
            <p>
              Pada method <code>delete_product</code>, baris data tidak dihapus permanen dengan <code>DELETE FROM</code>, melainkan diubah kolom <code>is_active = False</code> (<em>soft delete</em>) agar riwayat data tetap terjaga. Pemanggilan <code>dbsession.flush()</code> mengirim perubahan ke PostgreSQL di dalam transaksi aktif sehingga <code>id</code> dan timestamp langsung tersedia sebelum respons dikirim.
            </p>
          )}

          {stepRecap(
            "Langkah 6: Implementasi Service Layer",
            <ul style={{ margin: "0.25rem 0 0 1rem" }}>
              <li>Membuat package <code>products_api/services/</code> dengan class <code>ProductService</code> sebagai jembatan antara Views dan Models.</li>
              <li>Mengimplementasikan 6 operasi terstruktur: <code>get_all_products</code> (khusus produk aktif), <code>get_product_by_id</code>, <code>get_product_by_sku</code>, <code>create_product</code>, <code>update_product</code>, dan <code>delete_product</code> (soft delete).</li>
              <li>Menjaga kode tetap modular sehingga logika query dapat digunakan ulang di berbagai endpoint maupun diuji langsung secara terpisah.</li>
            </ul>
          )}
        </section>
      )}

      {showSection("langkah-7") && (
        <section>
          <StepHeader stepId="langkah-7" title="Langkah 7: Pembuatan API Endpoints & CORS" />
          <p>
            Kini kita menyatukan seluruh lapisan sebelumnya (Models, Schemas, dan Services) ke dalam rute URL, view handler REST API untuk <code>/api/v1/products</code>, serta handler <em>preflight</em> CORS.
          </p>

          <h4>7.1 Konfigurasi Routes (<code>products_api/routes.py</code>)</h4>
          <CodeBlock language="python" filename="products_api/routes.py">{`def includeme(config):
    """Configure routes."""
    config.add_route('home', '/')
    config.add_route('api_v1.products', '/api/v1/products')
    config.add_route('api_v1.product', r'/api/v1/products/{id:\\d+}')`}</CodeBlock>

          <h4>7.2 Membuat Views Produk (<code>products_api/views/product.py</code>)</h4>
          <p>Buat file baru <code>products_api/views/product.py</code> yang mengimplementasikan kelima endpoint CRUD:</p>
          <CodeBlock language="python" filename="products_api/views/product.py">{`from marshmallow import ValidationError
from pyramid.view import view_config
from pyramid.httpexceptions import HTTPNotFound, HTTPBadRequest, HTTPNoContent

from ..services.product import ProductService
from ..schemas.product import (
    ProductSchema,
    ProductCreateSchema,
    ProductUpdateSchema,
)


@view_config(route_name='api_v1.products', request_method='GET', renderer='json')
def get_products(request):
    """Get all active products."""
    products = ProductService.get_all_products(request.dbsession)
    schema = ProductSchema(many=True)
    return schema.dump(products)


@view_config(route_name='api_v1.products', request_method='POST', renderer='json')
def create_product(request):
    """Create a new product."""
    try:
        payload = request.json_body
    except ValueError:
        raise HTTPBadRequest(json={'errors': {'body': ['Invalid JSON payload']}})

    schema = ProductCreateSchema()
    try:
        product_data = schema.load(payload)
    except ValidationError as err:
        raise HTTPBadRequest(json={'errors': err.messages})

    # Check if SKU already exists
    if ProductService.get_product_by_sku(request.dbsession, product_data['sku']):
        raise HTTPBadRequest(
            json={'errors': {'sku': ['Product with this SKU already exists']}}
        )

    product = ProductService.create_product(request.dbsession, product_data)
    request.response.status = 201
    return ProductSchema().dump(product)


@view_config(route_name='api_v1.product', request_method='GET', renderer='json')
def get_product(request):
    """Get product by ID."""
    product_id = int(request.matchdict['id'])
    product = ProductService.get_product_by_id(request.dbsession, product_id)
    if not product or not product.is_active:
        raise HTTPNotFound()
    return ProductSchema().dump(product)


@view_config(route_name='api_v1.product', request_method='PUT', renderer='json')
def update_product(request):
    """Update existing product."""
    product_id = int(request.matchdict['id'])
    product = ProductService.get_product_by_id(request.dbsession, product_id)
    if not product or not product.is_active:
        raise HTTPNotFound()

    try:
        payload = request.json_body
    except ValueError:
        raise HTTPBadRequest(json={'errors': {'body': ['Invalid JSON payload']}})

    schema = ProductUpdateSchema()
    try:
        update_data = schema.load(payload)
    except ValidationError as err:
        raise HTTPBadRequest(json={'errors': err.messages})

    updated_product = ProductService.update_product(
        request.dbsession,
        product,
        update_data,
    )
    return ProductSchema().dump(updated_product)


@view_config(route_name='api_v1.product', request_method='DELETE')
def delete_product(request):
    """Soft delete a product."""
    product_id = int(request.matchdict['id'])
    product = ProductService.get_product_by_id(request.dbsession, product_id)
    if not product or not product.is_active:
        raise HTTPNotFound()

    ProductService.delete_product(request.dbsession, product)
    return HTTPNoContent()`}</CodeBlock>

          <h4>7.3 Registrasi Views (<code>products_api/views/__init__.py</code>)</h4>
          <CodeBlock language="python" filename="products_api/views/__init__.py">{`# Import views to register them
from .product import (
    get_products,
    create_product,
    get_product,
    update_product,
    delete_product,
)`}</CodeBlock>

          <h4>7.4 Handler Preflight CORS (<code>products_api/views/cors.py</code>)</h4>
          <p>
            Buat file <code>products_api/views/cors.py</code> untuk menangani permintaan <code>OPTIONS</code> dari browser sebelum request <code>POST</code>, <code>PUT</code>, atau <code>DELETE</code> lintas origin (misal dari React Vite di <code>localhost:5173</code> ke Pyramid di <code>localhost:6543</code>):
          </p>
          <CodeBlock language="python" filename="products_api/views/cors.py">{`from pyramid.view import view_config


@view_config(route_name='cors', renderer='json')
def cors_options_view(request):
    request.response.headers.update({
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, GET, DELETE, PUT, OPTIONS',
        'Access-Control-Allow-Headers': 'Origin, Content-Type, Accept, Authorization',
        'Access-Control-Max-Age': '1728000',
    })
    return {}`}</CodeBlock>

          <h4>7.5 Ringkasan 5 Endpoint CRUD Produk</h4>
          <div className="m7-table-wrapper">
            <table className="m7-table">
              <thead>
                <tr>
                  <th>Method</th>
                  <th>Endpoint</th>
                  <th>Fungsi</th>
                  <th>Status Sukses</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><span className="m7-method-badge">GET</span></td>
                  <td><code>/api/v1/products</code></td>
                  <td>Mengambil seluruh daftar produk aktif</td>
                  <td><code>200 OK</code></td>
                </tr>
                <tr>
                  <td><span className="m7-method-badge">POST</span></td>
                  <td><code>/api/v1/products</code></td>
                  <td>Memvalidasi input dan membuat produk baru (cek SKU unik)</td>
                  <td><code>201 Created</code></td>
                </tr>
                <tr>
                  <td><span className="m7-method-badge">GET</span></td>
                  <td><code>/api/v1/products/&#123;id&#125;</code></td>
                  <td>Mengambil detail satu produk aktif berdasarkan ID</td>
                  <td><code>200 OK</code></td>
                </tr>
                <tr>
                  <td><span className="m7-method-badge">PUT</span></td>
                  <td><code>/api/v1/products/&#123;id&#125;</code></td>
                  <td>Memperbarui data produk aktif secara parsial</td>
                  <td><code>200 OK</code></td>
                </tr>
                <tr>
                  <td><span className="m7-method-badge">DELETE</span></td>
                  <td><code>/api/v1/products/&#123;id&#125;</code></td>
                  <td>Melakukan soft delete (mengubah <code>is_active = False</code>)</td>
                  <td><code>204 No Content</code></td>
                </tr>
              </tbody>
            </table>
          </div>

          {calloutCheckpoint(
            "Langkah 7",
            "Verifikasi Import Routes, Views, dan CORS",
            <div>
              <p>Pastikan seluruh file routes dan views dapat diimpor tanpa <code>ImportError</code> atau <code>SyntaxError</code>:</p>
              <CodeBlock language="bash" filename="Terminal">{`python -c "import products_api.routes, products_api.views, products_api.views.cors; print('Routes & Views OK')"`}</CodeBlock>
              <p style={{ marginTop: "0.5rem" }}>
                Terminal harus mencetak <code>Routes &amp; Views OK</code> tanpa pesan error.
              </p>
            </div>
          )}

          {stepRecap(
            "Langkah 7: Pembuatan API Endpoints & CORS",
            <ul style={{ margin: "0.25rem 0 0 1rem" }}>
              <li>Mendaftarkan rute REST API <code>/api/v1/products</code> dan <code>/api/v1/products/&#123;id&#125;</code> pada <code>routes.py</code>.</li>
              <li>Membangun 5 view CRUD pada <code>views/product.py</code> yang menggabungkan validasi Marshmallow, pengecekan SKU duplikat, pemanggilan <code>ProductService</code>, serta kode status HTTP yang tepat (<code>200</code>, <code>201</code>, <code>204</code>, <code>400</code>, <code>404</code>).</li>
              <li>Menyediakan <code>views/cors.py</code> yang bekerja bersama callback <code>NewResponse</code> di <code>__init__.py</code> sehingga browser mengizinkan permintaan lintas port dari frontend React.</li>
            </ul>
          )}
        </section>
      )}

      {showSection("langkah-8") && (
        <section>
          <StepHeader stepId="langkah-8" title="Langkah 8: Pengujian API & Unit Testing" />
          <p>
            Tahap akhir backend adalah menjalankan server Pyramid, menguji seluruh skenario CRUD lewat <code>curl</code>, dan menulis unit test otomatis menggunakan <code>pytest</code>.
          </p>

          <h4>8.1 Menjalankan Server &amp; Menguji Endpoint dengan <code>curl</code></h4>
          <p>
            Jalankan <code>pserve development.ini</code> pada terminal pertama, lalu buka terminal kedua untuk mengeksekusi perintah <code>curl</code> di bawah ini:
          </p>
          <OsCommandTabs
            groupId="step-8-curl"
            tabs={[
              {
                id: "unix",
                label: "macOS / Linux",
                filename: "Terminal (macOS/Linux)",
                code: `# Jalankan aplikasi Pyramid
pserve development.ini

# 1. GET semua produk
curl -X GET http://localhost:6543/api/v1/products

# 2. POST membuat produk baru
curl -X POST http://localhost:6543/api/v1/products \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "New Product",
    "description": "A great new product",
    "price": 99.99,
    "sku": "NP1234",
    "is_active": true
  }'

# 3. PUT update produk
curl -X PUT http://localhost:6543/api/v1/products/1 \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Updated Product Name",
    "price": 109.99
  }'

# 4. DELETE (soft delete) produk
curl -X DELETE http://localhost:6543/api/v1/products/1`,
              },
              {
                id: "windows",
                label: "Windows (PowerShell)",
                filename: "PowerShell (Windows)",
                code: `# Jalankan aplikasi Pyramid di terminal pertama
pserve development.ini

# 1. GET semua produk (jalankan di terminal PowerShell kedua)
Invoke-RestMethod -Method Get -Uri http://localhost:6543/api/v1/products

# 2. POST membuat produk baru
$createBody = @{
  name = "New Product"
  description = "A great new product"
  price = 99.99
  sku = "NP1234"
  is_active = $true
} | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri http://localhost:6543/api/v1/products -ContentType "application/json" -Body $createBody

# 3. PUT update produk
$updateBody = @{
  name = "Updated Product Name"
  price = 109.99
} | ConvertTo-Json
Invoke-RestMethod -Method Put -Uri http://localhost:6543/api/v1/products/1 -ContentType "application/json" -Body $updateBody

# 4. DELETE (soft delete) produk
Invoke-RestMethod -Method Delete -Uri http://localhost:6543/api/v1/products/1`,
                note: "Invoke-RestMethod + ConvertTo-Json berjalan konsisten di PowerShell 5.1 (bawaan Windows 10/11) maupun PowerShell 7+ tanpa masalah escaping tanda kutip JSON.",
              },
            ]}
          />

          <h4>8.2 Membuat Unit Test Model (<code>tests/test_products.py</code>)</h4>
          <p>
            Buat file <code>tests/test_products.py</code> untuk memverifikasi pembuatan instance <code>Product</code>, auto-generated <code>id</code>, timestamp <code>created_at</code>, dan nilai default <code>is_active</code>:
          </p>
          <CodeBlock language="python" filename="tests/test_products.py">{`from products_api.models.product import Product


def test_product_model(dbsession):
    """Test product model."""
    product = Product(
        name='Test Product',
        price=10.99,
        sku='TEST123',
    )
    dbsession.add(product)
    dbsession.flush()

    assert product.id is not None
    assert product.created_at is not None
    assert product.is_active is True`}</CodeBlock>

          <p>
            Jalankan file unit test produk dengan <code>pytest</code> dari root folder proyek (hapus juga file test template <code>tests/test_views.py</code> dan <code>tests/test_functional.py</code> yang masih merujuk <code>MyModel</code> jika ingin menjalankan <code>pytest</code> secara menyeluruh):
          </p>
          <CodeBlock language="bash" filename="Terminal">{`pytest tests/test_products.py`}</CodeBlock>

          {calloutTroubleshooting(
            "Error DuplicateTable saat Menjalankan pytest",
            <ul style={{ margin: "0.25rem 0 0 1rem" }}>
              <li>
                <strong><code>DuplicateTable: relation &quot;products&quot; already exists</code>:</strong> Error ini terjadi jika <code>alembic/env.py</code> atau <code>products_api/__init__.py</code> menimpa URL <code>testing.ini</code> (<code>testing.sqlite</code>) dengan PostgreSQL dari <code>.env</code>, sehingga <code>alembic.command.stamp(..., &apos;base&apos;, purge=True)</code> di <code>tests/conftest.py</code> malah menghapus histori migrasi PostgreSQL development.
              </li>
              <li>
                <strong>Cara memperbaiki:</strong> Pastikan ketiga file (<code>products_api/__init__.py</code>, <code>products_api/alembic/env.py</code>, dan <code>products_api/models/__init__.py</code> dengan <code>settings.get(&apos;dbengine&apos;) or get_engine(settings)</code>) sudah sesuai kode terbaru di Langkah 2 dan Langkah 3. Jika histori <code>alembic_version</code> PostgreSQL sempat terhapus sebelumnya, sinkronkan kembali dengan <code>alembic -c development.ini stamp head</code> lalu jalankan ulang <code>pytest tests/test_products.py</code>.
              </li>
            </ul>
          )}

          {calloutCheckpoint(
            "Langkah 8",
            "Verifikasi Server API, Respons CRUD, dan Pytest",
            <div>
              <ul style={{ margin: "0.25rem 0 0 1rem" }}>
                <li>
                  <code>GET http://localhost:6543/api/v1/products</code> di browser atau terminal mengembalikan array JSON berisi produk aktif (termasuk data seeding <code>Laptop Premium</code> dan <code>Smartphone Pro</code>).
                </li>
                <li>
                  <code>POST</code> mengembalikan status <code>201 Created</code> dengan objek produk baru; mengirim SKU yang sama dua kali mengembalikan <code>400 Bad Request</code> berisi pesan <code>Product with this SKU already exists</code>.
                </li>
                <li>
                  <code>PUT</code> memperbarui field yang dikirim saja, dan <code>DELETE</code> mengembalikan <code>204 No Content</code> lalu produk tersebut tidak lagi muncul pada <code>GET /api/v1/products</code>.
                </li>
                <li>
                  Perintah <code>pytest</code> menampilkan <code>test_product_model PASSED</code> (warna hijau tanpa error).
                </li>
              </ul>
            </div>
          )}

          {stepRecap(
            "Langkah 8: Pengujian API & Unit Testing",
            <ul style={{ margin: "0.25rem 0 0 1rem" }}>
              <li>Menjalankan server pengembangan Pyramid di <code>http://localhost:6543</code> menggunakan <code>pserve development.ini</code>.</li>
              <li>Menguji seluruh alur CRUD (GET, POST, PUT, DELETE) secara end-to-end hingga data benar-benar tersimpan dan diperbarui di PostgreSQL.</li>
              <li>Menulis dan mengeksekusi unit test otomatis menggunakan <code>pytest</code> untuk memastikan perilaku dasar model <code>Product</code> tervalidasi sebelum pengembangan lanjutan.</li>
            </ul>
          )}
        </section>
      )}

      {showSection("bonus-react") && (
        <section>
          <BonusReactCollapsible>
            <p>
              Bagian bonus ini menghubungkan frontend <strong>React</strong> (menggunakan JavaScript/JSX murni, <code>react-router-dom</code>, Tailwind CSS, dan Fetch API) dengan backend Pyramid yang sudah berjalan di <code>http://localhost:6543</code>.
            </p>

            <h3>1. Persiapan Lingkungan React (Vite) &amp; Tailwind CSS</h3>
            <p>
              Buka terminal baru di luar folder backend, lalu inisialisasi proyek React modern menggunakan <strong>Vite</strong> dan plugin Tailwind CSS v4 (berjalan lancar di Node.js 20/22 lintas OS):
            </p>
            <CodeBlock language="bash" filename="Terminal">{`npm create vite@latest products-frontend -- --template react
cd products-frontend
npm install
npm install react-router-dom tailwindcss @tailwindcss/vite`}</CodeBlock>

            <p>Aktifkan plugin Tailwind di <code>vite.config.js</code> dan muat Tailwind di <code>src/index.css</code>:</p>
            <CodeBlock language="javascript" filename="vite.config.js">{`import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
});`}</CodeBlock>

            <CodeBlock language="css" filename="src/index.css">{`@import "tailwindcss";`}</CodeBlock>

            <h4>Struktur Folder <code>src/</code></h4>
            <CodeBlock language="text" filename="Struktur Folder src/">{`src/
├── api/
│   └── productApi.js
├── components/
│   └── product/
│       ├── ProductItem.jsx
│       └── ProductList.jsx
├── pages/
│   ├── ProductDetailPage.jsx
│   ├── ProductFormPage.jsx
│   └── ProductListPage.jsx
├── App.jsx
└── index.css`}</CodeBlock>

            {stepRecap(
              "Bonus Tahap 1: Setup React (Vite) & Tailwind CSS",
              <p>
                Kita menyiapkan proyek frontend React berbasis Vite lengkap dengan <code>react-router-dom</code> untuk navigasi antar halaman serta plugin <code>@tailwindcss/vite</code> agar seluruh class utilitas Tailwind langsung aktif saat menjalankan <code>npm run dev</code>.
              </p>
            )}

            <h3>2. Implementasi API Service (<code>src/api/productApi.js</code>)</h3>
            <p>
              Buat modul <code>src/api/productApi.js</code> untuk memusatkan seluruh pemanggilan Fetch API ke backend Pyramid:
            </p>
            <CodeBlock language="javascript" filename="src/api/productApi.js">{`const API_BASE_URL = 'http://localhost:6543/api/v1';

async function parseErrorMessage(response, fallback) {
  try {
    const errorData = await response.json();
    if (errorData && errorData.errors) {
      return JSON.stringify(errorData.errors);
    }
  } catch {
    // Fallback when server returns non-JSON error (e.g. HTML 500)
  }
  return \`\${fallback} (HTTP \${response.status})\`;
}

export const productApi = {
  async getAll() {
    const response = await fetch(\`\${API_BASE_URL}/products\`);
    if (!response.ok) {
      throw new Error(\`Failed to fetch products (HTTP \${response.status})\`);
    }
    return response.json();
  },

  async getById(id) {
    const response = await fetch(\`\${API_BASE_URL}/products/\${id}\`);
    if (!response.ok) {
      throw new Error(\`Failed to fetch product with id \${id} (HTTP \${response.status})\`);
    }
    return response.json();
  },

  async create(product) {
    const response = await fetch(\`\${API_BASE_URL}/products\`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(product),
    });

    if (!response.ok) {
      throw new Error(await parseErrorMessage(response, 'Failed to create product'));
    }
    return response.json();
  },

  async update(id, productUpdate) {
    const response = await fetch(\`\${API_BASE_URL}/products/\${id}\`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(productUpdate),
    });

    if (!response.ok) {
      throw new Error(await parseErrorMessage(response, 'Failed to update product'));
    }
    return response.json();
  },

  async delete(id) {
    const response = await fetch(\`\${API_BASE_URL}/products/\${id}\`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error(\`Failed to delete product with id \${id} (HTTP \${response.status})\`);
    }
  },
};`}</CodeBlock>

            {stepRecap(
              "Bonus Tahap 2: API Service",
              <p>
                Seluruh komunikasi HTTP (<code>getAll</code>, <code>getById</code>, <code>create</code>, <code>update</code>, dan <code>delete</code>) kini dibungkus di satu file <code>productApi.js</code> lengkap dengan ekstraksi pesan error validasi dari Marshmallow.
              </p>
            )}

            <h3>3. Halaman Daftar Produk</h3>
            <p>Buat tiga komponen berikut secara berurutan untuk menampilkan tabel daftar produk beserta tombol aksi:</p>

            <CodeBlock language="jsx" filename="src/pages/ProductListPage.jsx">{`import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productApi } from '../api/productApi';
import ProductList from '../components/product/ProductList';

const ProductListPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await productApi.getAll();
        setProducts(data);
        setLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unexpected error occurred');
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productApi.delete(id);
        setProducts(products.filter((product) => product.id !== id));
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to delete product');
      }
    }
  };

  if (loading) return <div className="text-center p-4">Loading...</div>;
  if (error) return <div className="text-red-500 p-4">{error}</div>;

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Products</h1>
        <Link
          to="/products/new"
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add New Product
        </Link>
      </div>

      {products.length === 0 ? (
        <p className="text-gray-500">No products found.</p>
      ) : (
        <ProductList products={products} onDelete={handleDelete} />
      )}
    </div>
  );
};

export default ProductListPage;`}</CodeBlock>

            <CodeBlock language="jsx" filename="src/components/product/ProductList.jsx">{`import React from 'react';
import ProductItem from './ProductItem';

const ProductList = ({ products, onDelete }) => {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-x-auto">
      <table className="min-w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Name
            </th>
            <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              SKU
            </th>
            <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Price
            </th>
            <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Status
            </th>
            <th className="py-3 px-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {products.map((product) => (
            <ProductItem
              key={product.id}
              product={product}
              onDelete={() => onDelete(product.id)}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductList;`}</CodeBlock>

            <CodeBlock language="jsx" filename="src/components/product/ProductItem.jsx">{`import React from 'react';
import { Link } from 'react-router-dom';

const ProductItem = ({ product, onDelete }) => {
  return (
    <tr>
      <td className="py-4 px-4">
        <Link
          to={\`/products/\${product.id}\`}
          className="text-blue-600 hover:text-blue-800 font-medium"
        >
          {product.name}
        </Link>
      </td>
      <td className="py-4 px-4">{product.sku}</td>
      <td className="py-4 px-4">\${Number(product.price).toFixed(2)}</td>
      <td className="py-4 px-4">
        <span
          className={\`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium \${
            product.is_active
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }\`}
        >
          {product.is_active ? 'Active' : 'Inactive'}
        </span>
      </td>
      <td className="py-4 px-4 text-right space-x-2">
        <Link
          to={\`/products/\${product.id}/edit\`}
          className="text-blue-600 hover:text-blue-800"
        >
          Edit
        </Link>
        <button
          onClick={onDelete}
          className="text-red-600 hover:text-red-800"
        >
          Delete
        </button>
      </td>
    </tr>
  );
};

export default ProductItem;`}</CodeBlock>

            {stepRecap(
              "Bonus Tahap 3: Halaman Daftar Produk",
              <p>
                Kita memisahkan tanggung jawab UI daftar produk menjadi halaman container (<code>ProductListPage</code> untuk fetch data, state loading/error/empty, dan aksi hapus), pembungkus tabel (<code>ProductList</code>), dan baris produk (<code>ProductItem</code>).
              </p>
            )}

            <h3>4. Halaman Detail, Form Create/Edit &amp; Router</h3>
            <p>Lengkapi halaman detail produk, form tambah/ubah produk dengan validasi klien sekaligus server, serta konfigurasi routing utama di <code>App.jsx</code>:</p>

            <CodeBlock language="jsx" filename="src/pages/ProductDetailPage.jsx">{`import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productApi } from '../api/productApi';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      try {
        const data = await productApi.getById(parseInt(id, 10));
        setProduct(data);
        setLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load product');
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleDelete = async () => {
    if (!product) return;
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productApi.delete(product.id);
        navigate('/products');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to delete product');
      }
    }
  };

  if (loading) return <div className="text-center p-4">Loading...</div>;
  if (error) return <div className="text-red-500 p-4">{error}</div>;
  if (!product) return <div className="text-center p-4">Product not found</div>;

  return (
    <div className="container mx-auto p-4">
      <div className="bg-white shadow-md rounded-lg p-6">
        <h1 className="text-2xl font-bold mb-4">{product.name}</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <p className="text-sm text-gray-500">SKU</p>
            <p>{product.sku}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Price</p>
            <p>\${Number(product.price).toFixed(2)}</p>
          </div>
          <div className="md:col-span-2">
            <p className="text-sm text-gray-500">Description</p>
            <p>{product.description || 'No description available'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Status</p>
            <p>{product.is_active ? 'Active' : 'Inactive'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Created</p>
            <p>{new Date(product.created_at).toLocaleDateString()}</p>
          </div>
        </div>

        <div className="flex space-x-4">
          <button
            onClick={() => navigate(\`/products/\${product.id}/edit\`)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
          >
            Delete
          </button>
          <button
            onClick={() => navigate('/products')}
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded"
          >
            Back to List
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;`}</CodeBlock>

            <CodeBlock language="jsx" filename="src/pages/ProductFormPage.jsx">{`import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productApi } from '../api/productApi';

const ProductFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    sku: '',
    is_active: true,
  });

  const [loading, setLoading] = useState(isEditMode);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [validationErrors, setValidationErrors] = useState({});

  useEffect(() => {
    const fetchProduct = async () => {
      if (!isEditMode || !id) return;
      try {
        const product = await productApi.getById(parseInt(id, 10));
        setFormData({
          name: product.name,
          description: product.description || '',
          price: String(product.price),
          sku: product.sku,
          is_active: product.is_active,
        });
        setLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load product');
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    if (validationErrors[name]) {
      setValidationErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validate = () => {
    const errors = {};
    const numericPrice = parseFloat(formData.price);

    if (!formData.name) errors.name = 'Name is required';
    if (Number.isNaN(numericPrice) || numericPrice <= 0) {
      errors.price = 'Price must be greater than 0';
    }
    if (!isEditMode && !formData.sku) errors.sku = 'SKU is required';

    if (formData.name && formData.name.length < 2) {
      errors.name = 'Name must be at least 2 characters';
    }
    if (formData.name && formData.name.length > 100) {
      errors.name = 'Name must be at most 100 characters';
    }
    if (formData.description && formData.description.length > 500) {
      errors.description = 'Description must be at most 500 characters';
    }
    if (!isEditMode && formData.sku && (formData.sku.length < 5 || formData.sku.length > 50)) {
      errors.sku = 'SKU must be between 5 and 50 characters';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setError(null);

    try {
      const payload = {
        ...formData,
        price: parseFloat(formData.price),
      };
      if (isEditMode) {
        const { sku, ...updateData } = payload;
        await productApi.update(parseInt(id, 10), updateData);
      } else {
        await productApi.create(payload);
      }
      navigate('/products');
    } catch (err) {
      let errorMessage = 'An error occurred';
      if (err instanceof Error) {
        try {
          const parsedErrors = JSON.parse(err.message);
          if (typeof parsedErrors === 'object' && parsedErrors !== null) {
            const formattedErrors = Object.entries(parsedErrors).reduce(
              (acc, [key, messages]) => {
                acc[key] = Array.isArray(messages) ? messages[0] : messages;
                return acc;
              },
              {}
            );
            setValidationErrors(formattedErrors);
            errorMessage = 'Please fix the validation errors';
          } else {
            errorMessage = err.message;
          }
        } catch {
          errorMessage = err.message;
        }
      }
      setError(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="text-center p-4">Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">
        {isEditMode ? 'Edit' : 'Create'} Product
      </h1>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg p-6">
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
            Name*
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            className={\`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none \${
              validationErrors.name ? 'border-red-500' : ''
            }\`}
          />
          {validationErrors.name && (
            <p className="text-red-500 text-xs italic mt-1">{validationErrors.name}</p>
          )}
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="description">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={3}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none"
          />
          {validationErrors.description && (
            <p className="text-red-500 text-xs italic mt-1">{validationErrors.description}</p>
          )}
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="price">
            Price*
          </label>
          <input
            id="price"
            name="price"
            type="number"
            step="0.01"
            min="0.01"
            value={formData.price}
            onChange={handleChange}
            className={\`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none \${
              validationErrors.price ? 'border-red-500' : ''
            }\`}
          />
          {validationErrors.price && (
            <p className="text-red-500 text-xs italic mt-1">{validationErrors.price}</p>
          )}
        </div>

        {!isEditMode && (
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="sku">
              SKU*
            </label>
            <input
              id="sku"
              name="sku"
              type="text"
              value={formData.sku}
              onChange={handleChange}
              className={\`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none \${
                validationErrors.sku ? 'border-red-500' : ''
              }\`}
            />
            {validationErrors.sku && (
              <p className="text-red-500 text-xs italic mt-1">{validationErrors.sku}</p>
            )}
          </div>
        )}

        <div className="mb-6">
          <label className="flex items-center">
            <input
              id="is_active"
              name="is_active"
              type="checkbox"
              checked={formData.is_active}
              onChange={handleChange}
              className="mr-2"
            />
            <span className="text-gray-700 text-sm font-bold">Active</span>
          </label>
        </div>

        <div className="flex items-center justify-between">
          <button
            type="submit"
            disabled={submitting}
            className={\`bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded \${
              submitting ? 'opacity-50 cursor-not-allowed' : ''
            }\`}
          >
            {submitting ? 'Saving...' : isEditMode ? 'Update' : 'Create'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductFormPage;`}</CodeBlock>

            <CodeBlock language="jsx" filename="src/App.jsx">{`import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ProductListPage from './pages/ProductListPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ProductFormPage from './pages/ProductFormPage';

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <header className="bg-white shadow">
          <div className="container mx-auto px-4 py-6">
            <h1 className="text-xl font-semibold text-gray-900">Product Management</h1>
          </div>
        </header>
        <main className="container mx-auto py-6">
          <Routes>
            <Route path="/" element={<Navigate to="/products" replace />} />
            <Route path="/products" element={<ProductListPage />} />
            <Route path="/products/new" element={<ProductFormPage />} />
            <Route path="/products/:id" element={<ProductDetailPage />} />
            <Route path="/products/:id/edit" element={<ProductFormPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;`}</CodeBlock>

            {calloutTroubleshooting(
              "Integrasi Frontend React ke Backend Pyramid",
              <p>
                Pastikan server Pyramid sedang aktif di <code>http://localhost:6543</code> sebelum menjalankan <code>npm run dev</code> di folder <code>products-frontend</code> (Vite berjalan di <code>http://localhost:5173</code>). Jika browser menampilkan error CORS pada console, periksa kembali apakah <code>add_cors_headers_response_callback</code> (subscriber <code>NewResponse</code>) dan route <code>OPTIONS</code> di <code>products_api/__init__.py</code> serta <code>views/cors.py</code> sudah terdaftar.
              </p>
            )}

            {stepRecap(
              "Bonus Tahap 4: Detail, Form CRUD & Router",
              <p>
                Kita menuntaskan seluruh alur antarmuka full-stack: menampilkan detail produk (<code>ProductDetailPage</code>), mendukung mode Create dan Edit dalam satu form tervalidasi (<code>ProductFormPage</code>), serta menghubungkan keempat rute pada <code>App.jsx</code>.
              </p>
            )}
          </BonusReactCollapsible>
        </section>
      )}

      {showSection("tugas-praktikum") && (
        <section id="tugas-praktikum">
          <h2>Tugas Pertemuan &amp; Rubrik Penilaian</h2>
          <p>
            Buat aplikasi backend REST API serupa dengan entitas yang berbeda (misalnya <code>User</code>, <code>Order</code>, <code>Category</code>, atau domain lain sesuai kebutuhan Anda) dengan memenuhi seluruh ketentuan berikut:
          </p>
          <ol>
            <li>Minimal memiliki <strong>2 model yang berelasi</strong> (contoh: <code>Category</code> dan <code>Product</code>, atau <code>User</code> dan <code>Order</code> menggunakan foreign key &amp; <code>relationship</code> SQLAlchemy).</li>
            <li>Implementasikan semua operasi <strong>CRUD</strong> (Create, Read All, Read Detail, Update, Delete).</li>
            <li>Gunakan validasi data masukan dan keluaran dengan <strong>Marshmallow</strong>.</li>
            <li>Terapkan <strong>service layer</strong> untuk memisahkan logika bisnis dari views.</li>
            <li>Buat dan terapkan migrasi database menggunakan <strong>Alembic</strong>.</li>
            <li>Sertakan <strong>unit test</strong> menggunakan <code>pytest</code> minimal untuk 2 endpoint.</li>
          </ol>

          <h3>Kriteria Penilaian</h3>
          <div className="m7-table-wrapper">
            <table className="m7-table">
              <thead>
                <tr>
                  <th>Komponen</th>
                  <th style={{ textAlign: "right" }}>Bobot</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Kesesuaian dengan spesifikasi</td>
                  <td style={{ textAlign: "right", fontWeight: 600 }}>30%</td>
                </tr>
                <tr>
                  <td>Implementasi relasi model</td>
                  <td style={{ textAlign: "right", fontWeight: 600 }}>20%</td>
                </tr>
                <tr>
                  <td>Validasi data</td>
                  <td style={{ textAlign: "right", fontWeight: 600 }}>15%</td>
                </tr>
                <tr>
                  <td>Struktur kode dan organisasi</td>
                  <td style={{ textAlign: "right", fontWeight: 600 }}>15%</td>
                </tr>
                <tr>
                  <td>Pengujian</td>
                  <td style={{ textAlign: "right", fontWeight: 600 }}>10%</td>
                </tr>
                <tr>
                  <td>Dokumentasi</td>
                  <td style={{ textAlign: "right", fontWeight: 600 }}>10%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {showSection("format-pengumpulan") && (
        <section id="format-pengumpulan">
          <h2>Format Pengumpulan &amp; Referensi Resmi</h2>
          <ul>
            <li>
              <strong>Format Folder Pengumpulan:</strong> <code>[NAMA]_[NIM]_pertemuan7</code> di dalam repositori praktikum GitHub Anda (<code>pemrograman_web_itera_[NIM]</code>).
            </li>
            <li>
              <strong>Dokumentasi <code>README.md</code>:</strong> Sertakan identitas praktikan, deskripsi relasi 2 model, langkah instalasi &amp; konfigurasi <code>.env</code>, perintah migrasi Alembic, cara menjalankan server <code>pserve</code>, cara menjalankan <code>pytest</code>, serta cara menjalankan frontend React (jika mengerjakan bagian bonus).
            </li>
            <li>
              <strong>File yang Tidak Boleh Diunggah:</strong> Pastikan <code>venv/</code>, <code>.env</code>, <code>__pycache__/</code>, dan <code>node_modules/</code> terdaftar di <code>.gitignore</code>.
            </li>
          </ul>

          <SubmissionBox pertemuan={7} />

          <h3>Referensi Resmi</h3>
          <ul>
            <li>
              <a href="https://docs.sqlalchemy.org/" target="_blank" rel="noopener noreferrer">
                SQLAlchemy Documentation (docs.sqlalchemy.org)
              </a>
            </li>
            <li>
              <a href="https://alembic.sqlalchemy.org/" target="_blank" rel="noopener noreferrer">
                Alembic Documentation (alembic.sqlalchemy.org)
              </a>
            </li>
            <li>
              <a href="https://docs.pylonsproject.org/projects/pyramid/" target="_blank" rel="noopener noreferrer">
                Pyramid Framework Documentation (docs.pylonsproject.org)
              </a>
            </li>
            <li>
              <a href="https://marshmallow.readthedocs.io/" target="_blank" rel="noopener noreferrer">
                Marshmallow Documentation (marshmallow.readthedocs.io)
              </a>
            </li>
            <li>
              <a href="https://www.postgresql.org/docs/" target="_blank" rel="noopener noreferrer">
                PostgreSQL Documentation (postgresql.org/docs)
              </a>
            </li>
          </ul>
        </section>
      )}
    </Modul7ProgressProvider>
  );
}
