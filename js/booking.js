/* ==========================================================================
   MOUNTARA JOURNEY - SISTEM PENDAFTARAN & INTEGRASI WHATSAPP
   ========================================================================== */

function openWhatsAppWithMessage(message) {
  const cleanPhone = SITE_CONFIG.whatsappNumber.replace(/\D/g, "");
  const encodedText = encodeURIComponent(message);
  const waUrl = `https://wa.me/${cleanPhone}?text=${encodedText}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");
}

function showToast(message) {
  let toast = document.getElementById("global-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "global-toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 4000);
}

function showConfirmationModal({ title, summaryText, onConfirm }) {
  const modal = document.getElementById("confirm-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const btnCancel = document.getElementById("modal-cancel");
  const btnConfirm = document.getElementById("modal-confirm");

  if (!modal) {
    onConfirm();
    return;
  }

  modalTitle.textContent = title;
  modalSummary.textContent = summaryText;
  modal.classList.add("active");

  const closeModal = () => modal.classList.remove("active");

  btnCancel.onclick = closeModal;
  modal.onclick = (e) => {
    if (e.target === modal) closeModal();
  };

  btnConfirm.onclick = () => {
    closeModal();
    onConfirm();
  };
}

/* ==========================================================================
   FORMULIR OPEN TRIP
   ========================================================================== */
function initOpenTripForm() {
  const form = document.getElementById("open-trip-form");
  const destSelect = document.getElementById("ot-destinasi");
  const summaryBox = document.getElementById("ot-summary-box");
  const summaryContent = document.getElementById("ot-summary-content");

  if (!form || !destSelect) return;

  // Isi dropdown destinasi dari TRIPS_DATA
  TRIPS_DATA.forEach((trip) => {
    const option = document.createElement("option");
    option.value = `${trip.name} (${trip.category})`;
    option.dataset.id = trip.id;
    option.textContent = `${trip.name} — ${trip.category}`;
    destSelect.appendChild(option);
  });

  // Cek parameter URL ?daftar=id_gunung
  const params = new URLSearchParams(window.location.search);
  const preselectedId = params.get("daftar");
  if (preselectedId) {
    const matchedTrip = TRIPS_DATA.find((t) => t.id === preselectedId);
    if (matchedTrip) {
      destSelect.value = `${matchedTrip.name} (${matchedTrip.category})`;
    }
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nama = document.getElementById("ot-nama").value.trim();
    const wa = document.getElementById("ot-wa").value.trim();
    const email = document.getElementById("ot-email").value.trim();
    const destinasi = destSelect.value;
    const tanggal = document.getElementById("ot-tanggal").value.trim();
    const jumlah = document.getElementById("ot-jumlah").value.trim();
    const catatan = document.getElementById("ot-catatan").value.trim() || "-";

    if (!nama || !wa || !email || !destinasi || !tanggal || !jumlah) {
      showToast("Mohon lengkapi seluruh kolom wajib pada formulir.");
      return;
    }

    const waMessage =
`Halo Mountara Journey, saya ingin mendaftar Open Trip.
Nama: ${nama}
Nomor WhatsApp: ${wa}
Email: ${email}
Destinasi: ${destinasi}
Tanggal Keberangkatan: ${tanggal}
Jumlah Peserta: ${jumlah} orang
Catatan: ${catatan}
Mohon informasi lebih lanjut mengenai pendaftaran dan pembayaran. Terima kasih.`;

    showConfirmationModal({
      title: "Konfirmasi Pendaftaran Open Trip",
      summaryText: waMessage,
      onConfirm: () => {
        showToast("Data pendaftaran tervalidasi! Mengarahkan ke WhatsApp Admin...");
        if (summaryBox && summaryContent) {
          summaryContent.textContent = waMessage;
          summaryBox.classList.add("active");
          summaryBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
        setTimeout(() => {
          openWhatsAppWithMessage(waMessage);
        }, 650);
      }
    });
  });
}

/* ==========================================================================
   FORMULIR PRIVATE TRIP
   ========================================================================== */
function initPrivateTripForm() {
  const form = document.getElementById("private-trip-form");
  const destSelect = document.getElementById("pt-destinasi");

  if (!form) return;

  if (destSelect) {
    TRIPS_DATA.forEach((trip) => {
      const option = document.createElement("option");
      option.value = trip.name;
      option.textContent = `${trip.name} (${trip.location})`;
      destSelect.appendChild(option);
    });
    const customOpt = document.createElement("option");
    customOpt.value = "Destinasi Custom (Tulis di Catatan)";
    customOpt.textContent = "Destinasi Lainnya / Custom";
    destSelect.appendChild(customOpt);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nama = document.getElementById("pt-nama").value.trim();
    const wa = document.getElementById("pt-wa").value.trim();
    const destinasi = destSelect.value;
    const jumlah = document.getElementById("pt-jumlah").value.trim();
    const tanggal = document.getElementById("pt-tanggal").value.trim();
    const jenis = document.getElementById("pt-jenis").value;
    const catatan = document.getElementById("pt-catatan").value.trim() || "-";

    if (!nama || !wa || !destinasi || !jumlah || !tanggal || !jenis) {
      showToast("Mohon lengkapi seluruh informasi permintaan Private Trip.");
      return;
    }

    const waMessage =
`Halo Mountara Journey, saya ingin mengajukan permintaan Private Trip.
Nama: ${nama}
Nomor WhatsApp: ${wa}
Pilihan Destinasi: ${destinasi}
Jumlah Peserta: ${jumlah} orang
Tanggal Keberangkatan: ${tanggal}
Jenis Perjalanan: ${jenis}
Catatan Tambahan: ${catatan}
Mohon informasi estimasi biaya dan ketersediaan jadwal. Terima kasih.`;

    showConfirmationModal({
      title: "Konfirmasi Permintaan Private Trip",
      summaryText: waMessage,
      onConfirm: () => {
        showToast("Permintaan Private Trip siap! Membuka WhatsApp Admin...");
        setTimeout(() => {
          openWhatsAppWithMessage(waMessage);
        }, 650);
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initOpenTripForm();
  initPrivateTripForm();
});