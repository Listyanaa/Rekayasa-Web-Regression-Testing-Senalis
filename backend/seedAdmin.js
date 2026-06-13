const User = require("./models/User");

(async () => {
  try {

    await User.create({
      nama: "Admin Dinas",
      email: "admin@gmail.com",
      password: "admin123", // 🔥 akan di-hash otomatis
      role: "admin"
    });

    console.log("Admin berhasil dibuat");
    process.exit();

  } catch (error) {
    console.error(error);
    process.exit(1);
  }
})();