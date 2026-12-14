<script>
const projectsData = {
    "project-1": {
        title: "Desain Website Sekolah",
        category: "Educational Website",
        date: "12 September 2026",
        image: "sekolah.png",
        desc1: "Website SMKN 11 Semarang dirancang sebagai platform informasi digital yang modern, informatif, dan mudah diakses oleh calon peserta didik, orang tua, alumni, serta masyarakat umum.",
        desc2: "Website ini menyajikan berbagai informasi mengenai profil sekolah, program keahlian, prestasi siswa, karya unggulan, mitra industri, hingga informasi penerimaan peserta didik baru (PPDB). Dilengkapi dengan tampilan antarmuka yang responsif dan navigasi yang intuitif, website ini diharapkan dapat meningkatkan aksesibilitas informasi sekaligus memperkuat citra sekolah sebagai institusi pendidikan vokasi yang adaptif terhadap perkembangan teknologi.",
        url: "https://www.figma.com/proto/bjohNDXQuiabSyGBcjS0u3/project?node-id=3463-5810&starting-point-node-id=2951%3A6742&t=9HsbBV5A22h0cjWh-1"
    },
    "project-2": {
        title: "Desain Website Pertanian",
        category: "Company Profile",
        date: "12 September 2026",
        image: "pertanian.png",
        desc1: "Rancangan antarmuka website profil korporasi pertanian di Jawa Tengah yang menampilkan visi perusahaan, layanan agrikultur, serta informasi komoditas secara terstruktur.",
        desc2: "Dirancang dengan navigasi yang jelas dan tata letak yang rapi agar mudah diakses oleh mitra, petani, maupun pengunjung umum.",
        url: "https://www.figma.com/proto/bjohNDXQuiabSyGBcjS0u3/project?node-id=3-980&starting-point-node-id=3%3A980&t=t8Bas4q0zBOl5cVX-1"
    },
    "project-3": {
        title: "Desain Aplikasi Pengatur Keuangan",
        category: "Finance Management Application",
        date: "12 September 2026",
        image: "UI.png",
        desc1: "Desain UI aplikasi mobile pengatur keuangan untuk membantu mencatat pemasukan, pengeluaran, serta memantau anggaran dengan lebih mudah.",
        desc2: "Fokus pada tampilan yang ringkas, ikon yang jelas, dan alur penggunaan yang nyaman sehari-hari.",
        url: "https://www.figma.com/proto/zvQW44o36vxapw6iY8gCAq/ui-ux_Fredella.Z.B_smkn11smg?node-id=156-175&t=zI0rfLoxgsZ8G69P-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1"
    },
    "project-4": {
        title: "Kartu Permainan Edukasi",
        category: "Educational Card Game",
        date: "12 September 2026",
        image: "card.png",
        desc1: "Desain kartu permainan edukasi yang menggabungkan elemen visual menarik agar proses belajar terasa lebih seru dan interaktif.",
        desc2: "Disusun dengan tipografi yang mudah dibaca dan komposisi kartu yang konsisten.",
        url: "https://drive.google.com/drive/folders/1beFoj9Bfhz-Ve46zgXdt2nF4qTIJk8Eq?usp=drive_link"
    },
    "project-5": {
        title: "Desain Aplikasi Wastraku",
        category: "E-Commerce Application",
        date: "12 September 2026",
        image: "wastra.png",
        desc1: "Desain aplikasi marketplace WastraKu untuk mempermudah eksplorasi dan pembelian produk wastra serta batik lokal.",
        desc2: "Dirancang dengan alur katalog dan detail produk yang ramah pengguna.",
        url: "https://www.figma.com/proto/DuCTqtX7M98iq84sEJW4fy/WastraKu?node-id=1912-1910&starting-point-node-id=54%3A65&t=2LVZurhgiwNNUSLV-1"
    },
    "project-6": {
        title: "Desain Website Dapur Nusantara",
        category: "Website Recipe",
        date: "12 September 2026",
        image: "dapur.png",
        desc1: "Desain website resep kuliner Nusantara yang memudahkan pengguna mencari dan membaca resep masakan khas daerah.",
        desc2: "Tata letak dibuat terstruktur agar langkah memasak mudah diikuti.",
        url: "https://www.figma.com/proto/Q5gh7lc9nZSLCu5rG0oazR/zalfarez-team?node-id=604-3254&starting-point-node-id=604%3A3254&t=v3wNx5C33TnWM69j-1"
    }
};

const detailView = document.getElementById("projectDetailView");
const backBtn = document.getElementById("backToHomeBtn");

document.querySelectorAll(".polaroid-card[data-project]").forEach((card) => {
    card.addEventListener("click", () => {
        const p = projectsData[card.dataset.project];
        if (!p) return;

        const detailImg = document.getElementById("detailImage");
        detailImg.src = p.image;
        detailImg.alt = p.title;

        document.getElementById("detailTitle").textContent = p.title;
        document.getElementById("detailCategory").textContent = p.category;
        document.getElementById("detailDate").textContent = p.date;
        document.getElementById("detailDesc1").textContent = p.desc1;
        document.getElementById("detailDesc2").textContent = p.desc2;
        document.getElementById("detailOpenBtn").href = p.url;

        document.querySelectorAll("nav, header, section, .grid-paper-area, footer").forEach((el) => {
            el.hidden = true;
        });
        detailView.hidden = false;
        window.scrollTo({ top: 0, behavior: "instant" });
        setActiveNav("project");
    });
});

backBtn.addEventListener("click", () => {
    detailView.hidden = true;
    document.querySelectorAll("nav, header, section, .grid-paper-area, footer").forEach((el) => {
        el.hidden = false;
    });
    document.getElementById("home").scrollIntoView({ behavior: "instant" });
    setActiveNav("home");
});

function openModal(img) {
    document.getElementById("certModal").style.display = "flex";
    document.getElementById("modalImg").src = img.src;
}

const desktopLinks = document.querySelectorAll(".navbar a");
const mobileItems = document.querySelectorAll(".mobile-nav-item");
const trackedIds = ["home", "about", "project", "certificate", "contact"];
let isClickScrolling = false;
let clickScrollTimer = null;
let rafId = null;

function setActiveNav(id) {
    if (!id) return;

    desktopLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + id);
    });

    mobileItems.forEach((item) => {
        const target = item.dataset.target || (item.getAttribute("href") || "").replace("#", "");
        item.classList.toggle("is-active", target === id);
    });
}

function getCurrentVisibleSection() {
    if (detailView && !detailView.hidden) {
        return "project";
    }

    if (window.scrollY <= 50) {
        return "home";
    }

    const viewportHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;

    if (viewportHeight + window.scrollY >= docHeight - 30) {
        return "contact";
    }

    const triggerLine = viewportHeight * 0.35;
    let activeId = "home";

    // Ambil section terakhir yang bagian atasnya sudah melewati garis deteksi layar
    trackedIds.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerLine) {
            activeId = id;
        }
    });

    return activeId;
}

function updateActiveNavByScroll() {
    rafId = null;
    if (isClickScrolling) return;
    setActiveNav(getCurrentVisibleSection());
}

function scheduleNavUpdate() {
    if (rafId !== null) return;
    rafId = requestAnimationFrame(updateActiveNavByScroll);
}

function handleNavClick(id) {
    if (!id) return;
    setActiveNav(id);
    isClickScrolling = true;
    clearTimeout(clickScrollTimer);
    clickScrollTimer = setTimeout(() => {
        isClickScrolling = false;
        setActiveNav(getCurrentVisibleSection());
    }, 650);
}

desktopLinks.forEach((link) => {
    link.addEventListener("click", () => {
        handleNavClick((link.getAttribute("href") || "").replace("#", ""));
    });
});

mobileItems.forEach((item) => {
    item.addEventListener("click", () => {
        handleNavClick(item.dataset.target || (item.getAttribute("href") || "").replace("#", ""));
    });
});

window.addEventListener("scroll", scheduleNavUpdate, { passive: true });
window.addEventListener("resize", scheduleNavUpdate);
document.addEventListener("DOMContentLoaded", () => setActiveNav(getCurrentVisibleSection()));
setActiveNav(getCurrentVisibleSection());
</script>