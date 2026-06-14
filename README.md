# Regression Test Suite REST API

![CI](https://github.com/Listyanaa/Rekayasa-Web-Regression-Testing-Senalis/actions/workflows/test.yml/badge.svg)

![Coverage](images/coverage.png)

## Deskripsi Proyek
Repository ini berisi implementasi Regression Test Suite pada REST API menggunakan Jest dan Supertest untuk memastikan perubahan kode tidak merusak fungsionalitas yang sudah berjalan sebelumnya. Testing dilakukan pada fitur manajemen laporan yang menerapkan operasi CRUD (Create, Read, Update, Delete).

## Teknologi yang Digunakan
* Node.js
* Express.js
* MySQL
* Sequelize
* Jest
* Supertest
* GitHub Actions

## Cara Menjalankan Project
  ### 1. Clone Repository
  git clone https://github.com/Listyanaa/Rekayasa-Web-Regression-Testing-Senalis.git

  ### 2. Masuk ke Folder Backend
  cd backend

  ### 3. Install Dependency
  npm install

  ### 4. Menjalankan Test
  npm test

  ### 5. Menjalankan Test dengan Coverage
  npm test -- --coverage


# Implementasi Test Case
Regression Test Suite terdiri dari 20 test case yang mencakup happy path dan error scenario.

| Kode | Test Case                                    |
| ---- | -------------------------------------------- |
| TC01 | Get seluruh laporan                          |
| TC02 | Get seluruh laporan ketika database error    |
| TC03 | Get detail laporan berdasarkan ID            |
| TC04 | Get detail laporan dengan ID tidak ditemukan |
| TC05 | Create laporan berhasil                      |
| TC06 | Create laporan dengan field kosong           |
| TC07 | Create laporan tanpa upload foto             |
| TC08 | Update laporan berhasil                      |
| TC09 | Update laporan dengan ID tidak ditemukan     |
| TC10 | Delete laporan berhasil                      |
| TC11 | Delete laporan dengan ID tidak ditemukan     |
| TC12 | Get laporan milik user                       |
| TC13 | Get laporan milik user saat database error   |
| TC14 | Get laporan terpopuler                       |
| TC15 | Get laporan terpopuler saat database error   |
| TC16 | Update status dengan ID tidak ditemukan      |
| TC17 | Update status dengan nilai tidak valid       |
| TC18 | Update status selesai tanpa foto             |
| TC19 | Update status menjadi proses                 |
| TC20 | Update status selesai berhasil               |


# Hasil Pengujian
Seluruh test berhasil dijalankan.
Output:
![Hasil Test](images/test-result.png)

Jumlah test:
* Test Suites : 1 Passed
* Test Cases : 20 Passed
* Failed : 0


# Demonstrasi Regression Testing
Untuk membuktikan regression testing berjalan dengan baik, dilakukan simulasi perubahan kode pada fungsi `createLaporan()`.
Validasi upload foto dihapus dari controller:

```javascript
if (!req.file) {
  return res.status(400).json({
    message: "Foto wajib diupload"
  });
}
```

Setelah validasi tersebut dihapus, test case TC07 - should reject when foto not uploaded mengalami kegagalan (failing test). Hal ini menunjukkan bahwa regression test berhasil mendeteksi perubahan yang tidak disengaja pada sistem.

**Screenshot Failing Test**
![Regression Test](images/regression-test.png)

Setelah kode dikembalikan seperti semula, seluruh test kembali berhasil dijalankan.
![Regression Test](images/test-result.png)


# Code Coverage
Coverage diukur menggunakan perintah:
npm test -- --coverage

Hasil coverage:

| Metric     | Hasil  |
| ---------- | ------ |
| Statements | 84.72% |
| Branches   | 68.75% |
| Functions  | 100%   |
| Lines      | 84.72% |

Coverage yang diperoleh adalah **84.72%**, sehingga target telah terpenuhi.

**Screenshot Coverage**
![Coverage](images/coverage.png)


# Integrasi GitHub Actions
Continuous Integration (CI) diimplementasikan menggunakan GitHub Actions.
Workflow akan dijalankan secara otomatis setiap kali terjadi:

* Push ke branch main
* Pull Request ke branch main

File workflow:
.github/workflows/test.yml

Tahapan workflow:
1. Checkout repository
2. Setup Node.js
3. Install dependency
4. Menjalankan Jest Test Suite

**Screenshot GitHub Actions**

![GitHub Actions](images/github-actions.png)
![GitHub Actions](images/github-actions1.png)

# Kesimpulan

Regression Test Suite berhasil diimplementasikan menggunakan Jest dan Supertest dengan total 20 test case.

Hasil pengujian menunjukkan bahwa:

* Seluruh endpoint telah diuji menggunakan happy path dan error scenario.
* Regression bug berhasil dideteksi ketika validasi pada proses create laporan dihapus.
* Coverage mencapai 84.72%, melebihi target minimal 75%.
* GitHub Actions berhasil menjalankan test secara otomatis setiap terjadi perubahan pada repository.

Dengan demikian seluruh spesifikasi tugas telah berhasil dipenuhi.
