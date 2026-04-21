function submitForm(){
  const nama = document.getElementById('nama').value;
  const telp = document.getElementById('telp').value;
  const alamat = document.getElementById('alamat').value;
  const jenis = document.querySelector('input[name="jenis"]:checked').value;
  const menu = document.getElementById('menu').value;
  const jumlah = document.getElementById('jumlah').value;
  const tanggal = document.getElementById('tanggal').value;

  alert(`Pesanan Berhasil!\nNama: ${nama}\nTelp: ${telp}\nAlamat: ${alamat}\nJenis: ${jenis}\nMenu: ${menu}\nJumlah: ${jumlah}\nTanggal: ${tanggal}`);

  document.querySelector('form').reset();
  return false;
}
