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
test("TC01 - should return all laporan", async () => {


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
test("TC02 - should return 500 when database error occurs", async () => {


Laporan.findAll.mockRejectedValue(
  new Error("Database Error")
);

await laporanController.getLaporan(req, res);

expect(res.status).toHaveBeenCalledWith(500);


});

// =====================================
// TEST CASE 3
// =====================================
test("TC03 - should return laporan detail by id", async () => {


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
test("TC04 - should return 404 when laporan not found", async () => {


Laporan.findOne.mockResolvedValue(null);

await laporanController.getDetailLaporan(req, res);

expect(res.status).toHaveBeenCalledWith(404);


});

// =====================================
// TEST CASE 5
// =====================================
test("TC05 - should create laporan successfully", async () => {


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
test("TC06 - should reject empty required field", async () => {


req.body = {};

await laporanController.createLaporan(req, res);

expect(res.status).toHaveBeenCalledWith(400);


});

// =====================================
// TEST CASE 7
// =====================================
test("TC07 - should reject when foto not uploaded", async () => {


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
test("TC08 - should update laporan successfully", async () => {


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
test("TC09 - should return 404 when laporan not found", async () => {


Laporan.findOne.mockResolvedValue(null);

await laporanController.updateLaporan(req, res);

expect(res.status).toHaveBeenCalledWith(404);


});

// =====================================
// TEST CASE 10
// =====================================
test("TC10 - should delete laporan successfully", async () => {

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
test("TC11 - should return 404 when laporan not found", async () => {


Laporan.findOne.mockResolvedValue(null);

await laporanController.deleteLaporan(req, res);

expect(res.status).toHaveBeenCalledWith(404);


});


test("TC12 - should return laporan saya", async () => {

  Laporan.findAll.mockResolvedValue([
    { id_laporan: 1 }
  ]);

  await laporanController.getLaporanSaya(req, res);

  expect(Laporan.findAll).toHaveBeenCalled();
  expect(res.json).toHaveBeenCalled();

});

test("TC13 - should return 500 on getLaporanSaya error", async () => {

  Laporan.findAll.mockRejectedValue(
    new Error("DB Error")
  );

  await laporanController.getLaporanSaya(req, res);

  expect(res.status).toHaveBeenCalledWith(500);

});

test("TC14 - should return laporan terpopuler", async () => {

  Laporan.findAll.mockResolvedValue([
    { id_laporan: 1 }
  ]);

  await laporanController.getLaporanTerpopuler(req, res);

  expect(res.json).toHaveBeenCalled();

});

test("TC15 - should return 500 on getLaporanTerpopuler error", async () => {

  Laporan.findAll.mockRejectedValue(
    new Error("DB Error")
  );

  await laporanController.getLaporanTerpopuler(req, res);

  expect(res.status).toHaveBeenCalledWith(500);

});

test("TC16 - should return 404 when laporan not found", async () => {

  req.params.id = 1;

  Laporan.findByPk.mockResolvedValue(null);

  await laporanController.updateStatusLaporan(req, res);

  expect(res.status).toHaveBeenCalledWith(404);

});

test("TC17 - should reject invalid status", async () => {

  req.params.id = 1;

  req.body = {
    status: "abc"
  };

  Laporan.findByPk.mockResolvedValue({});

  await laporanController.updateStatusLaporan(req, res);

  expect(res.status).toHaveBeenCalledWith(400);

});

test("TC18 - should reject selesai without foto", async () => {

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

test("TC19 - should update status successfully", async () => {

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

test("TC20 - should update selesai successfully", async () => {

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