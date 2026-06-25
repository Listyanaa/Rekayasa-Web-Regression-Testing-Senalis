const laporanController = require("../controllers/laporanController");
const Laporan = require("../models/Laporan");
const sequelize = require("../config/db");

jest.mock("../models/Laporan");

describe("Regression Test Suite", () => {

let req;
let res;

beforeEach(() => {

 
req = {
  params: {},
  body: {},
  query: {},
  file: null,
  user: { id: 1 }
};

res = {
  status: jest.fn().mockReturnThis(),
  json: jest.fn()
};

jest.clearAllMocks();


});

// =====================================
// TEST CASE 1
// =====================================
test("TC01 [GET /laporan] Menampilkan seluruh data laporan", async () => {


Laporan.findAll.mockResolvedValue([
  { id_laporan: 1, judul: "Sampah" }
]);

await laporanController.getLaporan(req, res);

expect(Laporan.findAll).toHaveBeenCalled();
expect(res.json).toHaveBeenCalled();


});

// =====================================
// TEST CASE 2
// =====================================
test("TC02 [GET /laporan] Menampilkan error 500 saat database bermasalah", async () => {


Laporan.findAll.mockRejectedValue(
  new Error("Database Error")
);

await laporanController.getLaporan(req, res);

expect(res.status).toHaveBeenCalledWith(500);


});

// =====================================
// TEST CASE 3
// =====================================
test("TC03 [GET /laporan/:id] Menampilkan detail laporan berdasarkan ID", async () => {


req.params.id = 1;

Laporan.findOne.mockResolvedValue({
  id_laporan: 1
});

await laporanController.getDetailLaporan(req, res);

expect(res.json).toHaveBeenCalled();


});

// =====================================
// TEST CASE 4
// =====================================
test("TC04 [GET /laporan/:id] Menampilkan error 404 jika laporan tidak ditemukan", async () => {


Laporan.findOne.mockResolvedValue(null);

await laporanController.getDetailLaporan(req, res);

expect(res.status).toHaveBeenCalledWith(404);


});

// =====================================
// TEST CASE 5
// =====================================
test("TC05 [POST /laporan] Berhasil menambahkan laporan baru", async () => {


req.body = {
  judul: "Tes",
  deskripsi: "Tes",
  lokasi: "Parepare",
  kecamatan: "Soreang"
};

req.file = {
  filename: "foto.jpg"
};

Laporan.create.mockResolvedValue({
  id_laporan: 1
});

await laporanController.createLaporan(req, res);

expect(Laporan.create).toHaveBeenCalled();


});

// =====================================
// TEST CASE 6
// =====================================
test("TC06 [POST /laporan] Menolak data wajib yang kosong", async () => {


req.body = {};

await laporanController.createLaporan(req, res);

expect(res.status).toHaveBeenCalledWith(400);


});

// =====================================
// TEST CASE 7
// =====================================
test("TC07 [POST /laporan] Menolak laporan tanpa foto", async () => {


req.body = {
  judul: "Tes",
  deskripsi: "Tes",
  lokasi: "Parepare",
  kecamatan: "Soreang"
};

await laporanController.createLaporan(req, res);

expect(res.status).toHaveBeenCalledWith(400);


});

// =====================================
// TEST CASE 8
// =====================================
test("TC08 [PUT /laporan/:id] Berhasil mengubah data laporan", async () => {


req.params.id = 1;

const mockUpdate = jest.fn();

Laporan.findOne.mockResolvedValue({
  id_user: 1,
  status: "terkirim",
  update: mockUpdate
});

await laporanController.updateLaporan(req, res);

expect(mockUpdate).toHaveBeenCalled();


});

// =====================================
// TEST CASE 9
// =====================================
test("TC09 [PUT /laporan/:id] Menampilkan error 404 jika laporan tidak ditemukan", async () => {


Laporan.findOne.mockResolvedValue(null);

await laporanController.updateLaporan(req, res);

expect(res.status).toHaveBeenCalledWith(404);


});

// =====================================
// TEST CASE 10
// =====================================
test("TC10 [DELETE /laporan/:id] Berhasil menghapus laporan", async () => {

  req.params.id = 1;

  jest.spyOn(sequelize, "query")
      .mockResolvedValue(true);

  Laporan.findOne.mockResolvedValue({
    id_user: 1,
    status: "terkirim"
  });

  Laporan.destroy.mockResolvedValue(1);

  await laporanController.deleteLaporan(req, res);

  expect(Laporan.destroy).toHaveBeenCalled();

});

// =====================================
// TEST CASE 11
// =====================================
test("TC11 [DELETE /laporan/:id] Menampilkan error 404 jika laporan tidak ditemukan", async () => {


Laporan.findOne.mockResolvedValue(null);

await laporanController.deleteLaporan(req, res);

expect(res.status).toHaveBeenCalledWith(404);


});


test("TC12 [GET /laporan-saya] Menampilkan daftar laporan milik pengguna", async () => {

  Laporan.findAll.mockResolvedValue([
    { id_laporan: 1 }
  ]);

  await laporanController.getLaporanSaya(req, res);

  expect(Laporan.findAll).toHaveBeenCalled();
  expect(res.json).toHaveBeenCalled();

});

test("TC13 [GET /laporan-saya] Menampilkan error 500 saat terjadi kesalahan database", async () => {

  Laporan.findAll.mockRejectedValue(
    new Error("DB Error")
  );

  await laporanController.getLaporanSaya(req, res);

  expect(res.status).toHaveBeenCalledWith(500);

});

test("TC14 [GET /laporan-terpopuler] Menampilkan daftar laporan terpopuler", async () => {

  Laporan.findAll.mockResolvedValue([
    { id_laporan: 1 }
  ]);

  await laporanController.getLaporanTerpopuler(req, res);

  expect(res.json).toHaveBeenCalled();

});

test("TC15 [GET /laporan-terpopuler] Menampilkan error 500 saat terjadi kesalahan database", async () => {

  Laporan.findAll.mockRejectedValue(
    new Error("DB Error")
  );

  await laporanController.getLaporanTerpopuler(req, res);

  expect(res.status).toHaveBeenCalledWith(500);

});

test("TC16 [PATCH /laporan/status/:id] Menampilkan error 404 jika laporan tidak ditemukan", async () => {

  req.params.id = 1;

  Laporan.findByPk.mockResolvedValue(null);

  await laporanController.updateStatusLaporan(req, res);

  expect(res.status).toHaveBeenCalledWith(404);

});

test("TC17 [PATCH /laporan/status/:id] Menolak perubahan status yang tidak valid", async () => {

  req.params.id = 1;

  req.body = {
    status: "abc"
  };

  Laporan.findByPk.mockResolvedValue({});

  await laporanController.updateStatusLaporan(req, res);

  expect(res.status).toHaveBeenCalledWith(400);

});

test("TC18 [PATCH /laporan/status/:id] Menolak status selesai tanpa foto bukti", async () => {

  req.params.id = 1;

  req.body = {
    status: "selesai"
  };

  Laporan.findByPk.mockResolvedValue({
    update: jest.fn()
  });

  await laporanController.updateStatusLaporan(req, res);

  expect(res.status).toHaveBeenCalledWith(400);

});

test("TC19 [PATCH /laporan/status/:id] Berhasil mengubah status laporan menjadi proses", async () => {

  req.params.id = 1;

  req.body = {
    status: "proses"
  };

  const mockUpdate = jest.fn();

  Laporan.findByPk.mockResolvedValue({
    update: mockUpdate
  });

  await laporanController.updateStatusLaporan(req, res);

  expect(mockUpdate).toHaveBeenCalled();

});

test("TC20 [PATCH /laporan/status/:id] Berhasil mengubah status laporan menjadi selesai", async () => {

  req.params.id = 1;

  req.body = {
    status: "selesai"
  };

  req.files = {
    foto_selesai: [
      {
        filename: "selesai.jpg"
      }
    ]
  };

  const mockUpdate = jest.fn();

  Laporan.findByPk.mockResolvedValue({
    update: mockUpdate
  });

  await laporanController.updateStatusLaporan(req, res);

  expect(mockUpdate).toHaveBeenCalled();

});

});