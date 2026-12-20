/* ============================================================================
   Pet Vaccination Tracker System — Interactive Portfolio Web Demo
   Faithfully mirrors the C# WinForms + EF Core architecture:
     Entities: Clinic, Veterinarian, User, Pet, PetHealthRecords, Email
     Portals:  AuthForm, MainFormVet, AdminForm, PetOwnerForm
   ============================================================================ */

(() => {
  const STORAGE_KEY = "pvts_demo_state_v1";

  const VACCINES = [
    "Rabies", "DHPP", "5-in-1", "6-in-1", "Canine Parvovirus",
    "Canine Distemper", "Canine Hepatitis", "Leptospirosis", "Bordetella",
    "Canine Influenza", "Lyme Disease", "Coronavirus (CCV)", "FVRCP",
    "FVR", "Calicivirus", "Panleukopenia", "FeLV (Feline Leukemia)",
    "FIV (Feline Immunodeficiency Virus)", "Chlamydia",
    "Myxomatosis (Rabbit)", "RHDV1 (Rabbit)", "RHDV2 (Rabbit)"
  ];

  const TEAM_MEMBERS = [
    { name: "Romalyn Amante", role: "Frontend Developer" },
    { name: "Stephanie Niccole Calawod", role: "Backend Developer" },
    { name: "Reca Maelah Conag", role: "Frontend Developer" },
    { name: "Odessa Kern Decano", role: "Frontend Developer" },
    { name: "Daphnie Regis Lorenzo", role: "Frontend Developer" },
    { name: "John Angelo Mikhail Reveche", role: "Backend Developer" }
  ];

  /* -------------------- SEED DATA -------------------- */
  function createSeedState() {
    const today = new Date();
    const fmt = (offsetDays) => {
      const d = new Date(today);
      d.setDate(d.getDate() + offsetDays);
      return d.toISOString().slice(0, 10);
    };

    return {
      clinics: [
        {
          ClinicID: 1,
          ClinicName: "PawCare Veterinary Clinic",
          Street: "142 Commonwealth Ave",
          City: "Quezon City",
          State: "Metro Manila",
          ZipCode: "1121"
        },
        {
          ClinicID: 2,
          ClinicName: "Bantay Hayop Animal Center",
          Street: "88 Katipunan Ave",
          City: "Quezon City",
          State: "Metro Manila",
          ZipCode: "1108"
        },
        {
          ClinicID: 3,
          ClinicName: "Happy Paws Pet Wellness",
          Street: "25 Tomas Morato Ave",
          City: "Quezon City",
          State: "Metro Manila",
          ZipCode: "1103"
        }
      ],
      vets: [
        { VetID: 1, LicenseNumber: "PRC-VET-004821", ClinicID: 1 },
        { VetID: 2, LicenseNumber: "PRC-VET-005190", ClinicID: 2 },
        { VetID: 3, LicenseNumber: "PRC-VET-006034", ClinicID: 3 }
      ],
      users: [
        {
          UserID: 1,
          FirstName: "System",
          LastName: "Administrator",
          UserEmail: "admin@pvts.ph",
          UserPassword: "admin123",
          UserRole: "Admin",
          VetID: null,
          SentPasswordRequest: false,
          SentAccountDeletion: false
        },
        {
          UserID: 2,
          FirstName: "Dr. Stephanie",
          LastName: "Calawod",
          UserEmail: "dr.calawod@pawcare.ph",
          UserPassword: "vet123",
          UserRole: "Veterinarian",
          VetID: 1,
          SentPasswordRequest: false,
          SentAccountDeletion: false
        },
        {
          UserID: 3,
          FirstName: "Dr. Mikhail",
          LastName: "Reveche",
          UserEmail: "dr.reveche@bantayhayop.ph",
          UserPassword: "vet123",
          UserRole: "Veterinarian",
          VetID: 2,
          SentPasswordRequest: false,
          SentAccountDeletion: false
        },
        {
          UserID: 4,
          FirstName: "Maria",
          LastName: "Santos",
          UserEmail: "maria.santos@email.com",
          UserPassword: "owner123",
          UserRole: "Pet Owner",
          VetID: null,
          SentPasswordRequest: false,
          SentAccountDeletion: false
        },
        {
          UserID: 5,
          FirstName: "Carlos",
          LastName: "Mendoza",
          UserEmail: "carlos.mendoza@email.com",
          UserPassword: "owner123",
          UserRole: "Pet Owner",
          VetID: null,
          SentPasswordRequest: true,
          SentAccountDeletion: false
        },
        {
          UserID: 6,
          FirstName: "Bianca",
          LastName: "Reyes",
          UserEmail: "bianca.reyes@email.com",
          UserPassword: "owner123",
          UserRole: "Pet Owner",
          VetID: null,
          SentPasswordRequest: false,
          SentAccountDeletion: true
        }
      ],
      pets: [
        {
          PetID: 101,
          PetName: "Mochi",
          OwnerName: "Maria Santos",
          Species: "Dog",
          Breed: "Shih Tzu",
          Gender: "Female",
          DateOfBirth: "2023-04-12",
          ColorsAndMarkings: "Cream & White",
          OwnerPhoneNumber: "0917-554-1208",
          Notes: "Friendly, slightly shy during injections. Prefers treats after checkup.",
          UserID: 4
        },
        {
          PetID: 102,
          PetName: "Kopi",
          OwnerName: "Maria Santos",
          Species: "Cat",
          Breed: "Domestic Shorthair",
          Gender: "Male",
          DateOfBirth: "2024-01-19",
          ColorsAndMarkings: "Brown Tabby",
          OwnerPhoneNumber: "0917-554-1208",
          Notes: "Indoor cat. Up to date on core vaccines.",
          UserID: 4
        },
        {
          PetID: 103,
          PetName: "Bantay",
          OwnerName: "Carlos Mendoza",
          Species: "Dog",
          Breed: "Aspin",
          Gender: "Male",
          DateOfBirth: "2022-08-03",
          ColorsAndMarkings: "Tan with Black Muzzle",
          OwnerPhoneNumber: "0918-320-9914",
          Notes: "Very active outdoor dog. Annual rabies booster required.",
          UserID: 5
        },
        {
          PetID: 104,
          PetName: "Luna",
          OwnerName: "Bianca Reyes",
          Species: "Cat",
          Breed: "Persian",
          Gender: "Female",
          DateOfBirth: "2023-11-22",
          ColorsAndMarkings: "Pure White",
          OwnerPhoneNumber: "0927-881-4402",
          Notes: "Sensitive to loud sounds; schedule morning visits.",
          UserID: 6
        },
        {
          PetID: 105,
          PetName: "Bruno",
          OwnerName: "Carlos Mendoza",
          Species: "Dog",
          Breed: "Golden Retriever",
          Gender: "Male",
          DateOfBirth: "2021-06-15",
          ColorsAndMarkings: "Golden",
          OwnerPhoneNumber: "0918-320-9914",
          Notes: "Healthy weight (29 kg). Mild seasonal allergies.",
          UserID: 5
        }
      ],
      records: [
        {
          RecordID: 1001,
          PetID: 101,
          PetName: "Mochi",
          Species: "Dog",
          Breed: "Shih Tzu",
          Gender: "Female",
          VaccineName: "Rabies",
          AdministeredBy: "Dr. Stephanie Calawod",
          DateAdministered: fmt(-60),
          NextDueDate: fmt(305),
          BatchNo: "RB-2026-041",
          Notes: "No adverse reaction observed.",
          VetID: 1
        },
        {
          RecordID: 1002,
          PetID: 101,
          PetName: "Mochi",
          Species: "Dog",
          Breed: "Shih Tzu",
          Gender: "Female",
          VaccineName: "5-in-1",
          AdministeredBy: "Dr. Stephanie Calawod",
          DateAdministered: fmt(-355),
          NextDueDate: fmt(10),
          BatchNo: "DH5-2025-882",
          Notes: "Annual booster coming up soon.",
          VetID: 1
        },
        {
          RecordID: 1003,
          PetID: 102,
          PetName: "Kopi",
          Species: "Cat",
          Breed: "Domestic Shorthair",
          Gender: "Male",
          VaccineName: "FVRCP",
          AdministeredBy: "Dr. Stephanie Calawod",
          DateAdministered: fmt(-25),
          NextDueDate: fmt(340),
          BatchNo: "FV-2026-119",
          Notes: "Core feline booster administered cleanly.",
          VetID: 1
        },
        {
          RecordID: 1004,
          PetID: 103,
          PetName: "Bantay",
          Species: "Dog",
          Breed: "Aspin",
          Gender: "Male",
          VaccineName: "Rabies",
          AdministeredBy: "Dr. Mikhail Reveche",
          DateAdministered: fmt(-380),
          NextDueDate: fmt(-15),
          BatchNo: "RB-2025-102",
          Notes: "Overdue for annual rabies renewal.",
          VetID: 2
        },
        {
          RecordID: 1005,
          PetID: 104,
          PetName: "Luna",
          Species: "Cat",
          Breed: "Persian",
          Gender: "Female",
          VaccineName: "Rabies",
          AdministeredBy: "Dr. Stephanie Calawod",
          DateAdministered: fmt(-12),
          NextDueDate: fmt(353),
          BatchNo: "RB-2026-098",
          Notes: "Calm during administration.",
          VetID: 1
        },
        {
          RecordID: 1006,
          PetID: 105,
          PetName: "Bruno",
          Species: "Dog",
          Breed: "Golden Retriever",
          Gender: "Male",
          VaccineName: "6-in-1",
          AdministeredBy: "Dr. Stephanie Calawod",
          DateAdministered: fmt(-3),
          NextDueDate: fmt(362),
          BatchNo: "DH6-2026-304",
          Notes: "Annual 6-in-1 booster complete.",
          VetID: 1
        },
        {
          RecordID: 1007,
          PetID: 105,
          PetName: "Bruno",
          Species: "Dog",
          Breed: "Golden Retriever",
          Gender: "Male",
          VaccineName: "Rabies",
          AdministeredBy: "Dr. Mikhail Reveche",
          DateAdministered: fmt(-90),
          NextDueDate: fmt(275),
          BatchNo: "RB-2026-019",
          Notes: "Good vitals before vaccination.",
          VetID: 2
        }
      ],
      emails: [
        {
          EmailID: 1,
          Title: "Upcoming 5-in-1 Booster Reminder for Mochi",
          Body: "Hi Maria! This is a friendly reminder that Mochi's annual 5-in-1 booster is due in 10 days. Feel free to visit PawCare Veterinary Clinic at your convenience.",
          FromUser: "Dr. Stephanie Calawod",
          WrittenByUserID: 2,
          UserID: 4,
          DateAndTimeEmailSent: fmt(-1) + " 09:30",
          IsRead: false,
          IsDeleted: false
        },
        {
          EmailID: 2,
          Title: "Kopi's FVRCP Vaccination Certificate Ready",
          Body: "Hello Maria, Kopi's FVRCP vaccine record (Batch FV-2026-119) has been logged into your account. You can review it anytime under Pet Profiles.",
          FromUser: "Dr. Stephanie Calawod",
          WrittenByUserID: 2,
          UserID: 4,
          DateAndTimeEmailSent: fmt(-25) + " 14:15",
          IsRead: true,
          IsDeleted: false
        },
        {
          EmailID: 3,
          Title: "Thank you for taking care of Mochi!",
          Body: "Hi Dr. Calawod, thank you for updating Kopi's record. We will drop by next week for Mochi's 5-in-1 shot!",
          FromUser: "Maria Santos",
          WrittenByUserID: 4,
          UserID: 2,
          DateAndTimeEmailSent: fmt(-1) + " 11:05",
          IsRead: false,
          IsDeleted: false
        }
      ]
    };
  }

  let state = loadState();
  let currentUser = null;
  let currentTab = "home";

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    const seed = createSeedState();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  /* -------------------- HELPERS -------------------- */
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const container = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  function openModal(title, htmlContent) {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalBody").innerHTML = htmlContent;
    document.getElementById("modalBackdrop").classList.remove("hidden");
  }

  function closeModal() {
    document.getElementById("modalBackdrop").classList.add("hidden");
  }

  function getVaccineStatus(nextDueDate) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(nextDueDate + "T00:00:00");
    const diffDays = Math.round((due - today) / (1000 * 60 * 60 * 24));
    if (diffDays < 0) return { label: "Overdue", cls: "badge-danger", days: diffDays };
    if (diffDays <= 30) return { label: `Due in ${diffDays}d`, cls: "badge-warning", days: diffDays };
    return { label: "Up to Date", cls: "badge-success", days: diffDays };
  }

  function getClinicForUser(user) {
    if (!user || !user.VetID) return null;
    const vet = state.vets.find((v) => v.VetID === user.VetID);
    if (!vet) return null;
    return state.clinics.find((c) => c.ClinicID === vet.ClinicID) || null;
  }

  function getAgeString(dob) {
    if (!dob) return "—";
    const birth = new Date(dob + "T00:00:00");
    const now = new Date();
    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    if (months < 0) {
      years--;
      months += 12;
    }
    if (years <= 0) return `${Math.max(months, 1)} mo`;
    return months > 0 ? `${years} yr ${months} mo` : `${years} yr`;
  }

  function nextId(arr, key) {
    return arr.reduce((m, item) => Math.max(m, item[key] || 0), 0) + 1;
  }

  /* -------------------- AUTH & SESSION -------------------- */
  function showAuthView() {
    currentUser = null;
    document.getElementById("authView").classList.remove("hidden");
    document.getElementById("appShell").classList.add("hidden");
    document.getElementById("loginError").classList.add("hidden");
    updateDemoBarActive("login");
  }

  function loginAsUser(user) {
    currentUser = user;
    document.getElementById("authView").classList.add("hidden");
    document.getElementById("appShell").classList.remove("hidden");

    const roleTag = document.getElementById("topbarRoleTag");
    const clinicWrap = document.getElementById("topbarClinicWrap");
    const inboxBtn = document.getElementById("btnTopInbox");

    document.getElementById("lblLoggedInAs").textContent = `${user.FirstName} ${user.LastName}`;

    if (user.UserRole === "Veterinarian") {
      roleTag.textContent = "Veterinarian Portal (MainFormVet)";
      const clinic = getClinicForUser(user);
      document.getElementById("lblClinicName").textContent = clinic ? clinic.ClinicName : "Unassigned Clinic";
      clinicWrap.classList.remove("hidden");
      inboxBtn.classList.remove("hidden");
      updateDemoBarActive("vet");
    } else if (user.UserRole === "Admin") {
      roleTag.textContent = "Admin Portal (AdminForm)";
      clinicWrap.classList.add("hidden");
      inboxBtn.classList.add("hidden");
      updateDemoBarActive("admin");
    } else {
      roleTag.textContent = "Pet Owner Portal (PetOwnerForm)";
      clinicWrap.classList.add("hidden");
      inboxBtn.classList.remove("hidden");
      updateDemoBarActive("owner");
    }

    currentTab = "home";
    renderSidebar();
    updateInboxBadge();
    renderCurrentTab();
  }

  function updateDemoBarActive(roleKey) {
    document.querySelectorAll("[data-quick-role]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.quickRole === roleKey);
    });
  }

  function updateInboxBadge() {
    const badge = document.getElementById("inboxBadge");
    if (!currentUser) return;
    const unread = state.emails.filter((e) => e.UserID === currentUser.UserID && !e.IsDeleted && !e.IsRead).length;
    if (unread > 0) {
      badge.textContent = unread;
      badge.classList.remove("hidden");
    } else {
      badge.classList.add("hidden");
    }
  }

  /* -------------------- SIDEBAR NAVIGATION -------------------- */
  const ICONS = {
    home: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    pets: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/></svg>`,
    plus: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`,
    syringe: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2l4 4"/><path d="M17 7l3-3"/><path d="M19 9L8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"/><path d="M9 11l4 4"/><path d="M5 19l-3 3"/></svg>`,
    chart: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
    userPlus: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>`,
    clinic: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`,
    list: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`,
    key: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>`,
    trash: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>`,
    info: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`
  };

  function getNavItems() {
    if (currentUser.UserRole === "Veterinarian") {
      return [
        { id: "home", label: "Home", icon: ICONS.home },
        { id: "vet-pets", label: "Pet Profiles", icon: ICONS.pets },
        { id: "vet-add-pet", label: "Add Pet Profile", icon: ICONS.plus },
        { id: "vet-records", label: "Vaccine Records", icon: ICONS.syringe },
        { id: "vet-add-record", label: "Add Vaccine Record", icon: ICONS.plus },
        { id: "vet-reports", label: "Vaccine Reports", icon: ICONS.chart },
        { id: "vet-reg-owner", label: "Register Pet Owner", icon: ICONS.userPlus },
        { id: "about", label: "About Us", icon: ICONS.info }
      ];
    }
    if (currentUser.UserRole === "Admin") {
      const pwCount = state.users.filter((u) => u.SentPasswordRequest).length;
      const delCount = state.users.filter((u) => u.SentAccountDeletion).length;
      return [
        { id: "home", label: "Home", icon: ICONS.home },
        { id: "admin-clinics", label: "Clinic List", icon: ICONS.list },
        { id: "admin-reg-clinic", label: "Register Clinic", icon: ICONS.clinic },
        { id: "admin-vets", label: "Veterinarian List", icon: ICONS.list },
        { id: "admin-reg-vet", label: "Register Vet", icon: ICONS.userPlus },
        { id: "admin-pw-req", label: "Password Requests", icon: ICONS.key, badge: pwCount },
        { id: "admin-del-req", label: "Deletion Requests", icon: ICONS.trash, badge: delCount },
        { id: "about", label: "About Us", icon: ICONS.info }
      ];
    }
    return [
      { id: "home", label: "Home", icon: ICONS.home },
      { id: "owner-pets", label: "Pet Profiles", icon: ICONS.pets },
      { id: "about", label: "About Us", icon: ICONS.info }
    ];
  }

  function renderSidebar() {
    const nav = document.getElementById("sidebarNav");
    const items = getNavItems();
    nav.innerHTML = items
      .map(
        (item) => `
      <button class="nav-item ${currentTab === item.id ? "active" : ""}" data-tab="${item.id}">
        ${item.icon}
        <span>${item.label}</span>
        ${item.badge ? `<span class="nav-badge">${item.badge}</span>` : ""}
      </button>`
      )
      .join("");

    nav.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentTab = btn.dataset.tab;
        renderSidebar();
        renderCurrentTab();
      });
    });
  }

  function navigateTo(tabId) {
    currentTab = tabId;
    renderSidebar();
    renderCurrentTab();
  }

  /* -------------------- MAIN VIEW ROUTER -------------------- */
  function renderCurrentTab() {
    const container = document.getElementById("appContent");
    switch (currentTab) {
      case "home":
        if (currentUser.UserRole === "Veterinarian") renderVetHome(container);
        else if (currentUser.UserRole === "Admin") renderAdminHome(container);
        else renderOwnerHome(container);
        break;
      case "vet-pets":
        renderVetPetsTable(container);
        break;
      case "vet-add-pet":
        renderVetAddPet(container);
        break;
      case "vet-records":
        renderVetRecordsTable(container);
        break;
      case "vet-add-record":
        renderVetAddRecord(container);
        break;
      case "vet-reports":
        renderVetReports(container);
        break;
      case "vet-reg-owner":
        renderVetRegisterOwner(container);
        break;
      case "admin-clinics":
        renderAdminClinicList(container);
        break;
      case "admin-reg-clinic":
        renderAdminRegisterClinic(container);
        break;
      case "admin-vets":
        renderAdminVetList(container);
        break;
      case "admin-reg-vet":
        renderAdminRegisterVet(container);
        break;
      case "admin-pw-req":
        renderAdminPasswordRequests(container);
        break;
      case "admin-del-req":
        renderAdminDeletionRequests(container);
        break;
      case "owner-pets":
        renderOwnerPets(container);
        break;
      case "about":
        renderAboutUs(container);
        break;
    }
  }

  /* ==================== VETERINARIAN VIEWS ==================== */
  function renderVetHome(el) {
    const overdue = state.records.filter((r) => getVaccineStatus(r.NextDueDate).days < 0).length;
    const dueSoon = state.records.filter((r) => {
      const d = getVaccineStatus(r.NextDueDate).days;
      return d >= 0 && d <= 30;
    }).length;
    const ownersCount = state.users.filter((u) => u.UserRole === "Pet Owner").length;

    el.innerHTML = `
      <div class="hero-banner">
        <h1>Because every record <span class="hero-accent">matters.</span></h1>
        <p>Welcome back, <strong>${escapeHtml(currentUser.FirstName + " " + currentUser.LastName)}</strong> — manage pet profiles, log vaccinations, and monitor clinic coverage.</p>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Registered Pets</div>
          <div class="kpi-value">${state.pets.length}</div>
          <div class="kpi-sub">Across ${ownersCount} pet owners</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Vaccination Records</div>
          <div class="kpi-value">${state.records.length}</div>
          <div class="kpi-sub">Logged in system</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Due Within 30 Days</div>
          <div class="kpi-value">${dueSoon}</div>
          <div class="kpi-sub">Upcoming boosters</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Overdue Shots</div>
          <div class="kpi-value">${overdue}</div>
          <div class="kpi-sub">Needs follow-up</div>
        </div>
      </div>

      <div class="feature-grid">
        <div class="feature-card" data-go="vet-pets">
          <div class="feature-icon">${ICONS.pets}</div>
          <h3>View Pet Profiles</h3>
          <p>Keep each pet's information organized and updated.</p>
        </div>
        <div class="feature-card" data-go="vet-records">
          <div class="feature-icon">${ICONS.syringe}</div>
          <h3>View Vaccine Records</h3>
          <p>Record and review all vaccines given to each pet.</p>
        </div>
        <div class="feature-card" data-go="vet-reports">
          <div class="feature-icon">${ICONS.chart}</div>
          <h3>View Vaccine Reports</h3>
          <p>Get insights for monitoring progress and coverage.</p>
        </div>
      </div>
    `;
    el.querySelectorAll("[data-go]").forEach((card) =>
      card.addEventListener("click", () => navigateTo(card.dataset.go))
    );
  }

  function renderVetPetsTable(el) {
    el.innerHTML = `
      <div class="page-header">
        <div>
          <h2>Pet Profiles</h2>
          <p>Search, view, or manage registered pets across all pet owners.</p>
        </div>
        <button class="btn btn-accent" id="btnGoAddPet">+ Add Pet Profile</button>
      </div>

      <div class="toolbar">
        <input type="text" class="search-input" id="petSearch" placeholder="Search by pet name, owner, breed, or ID..." />
        <select id="petSpeciesFilter" style="width:auto;">
          <option value="">All Species</option>
          <option value="Dog">Dog</option>
          <option value="Cat">Cat</option>
        </select>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Pet ID</th>
              <th>Pet Name</th>
              <th>Species</th>
              <th>Breed</th>
              <th>Gender</th>
              <th>Age</th>
              <th>Owner Name</th>
              <th>Contact</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody id="petTableBody"></tbody>
        </table>
      </div>
    `;

    document.getElementById("btnGoAddPet").addEventListener("click", () => navigateTo("vet-add-pet"));

    const renderRows = () => {
      const q = document.getElementById("petSearch").value.trim().toLowerCase();
      const sp = document.getElementById("petSpeciesFilter").value;
      const filtered = state.pets.filter((p) => {
        const matchQ =
          !q ||
          String(p.PetID).includes(q) ||
          p.PetName.toLowerCase().includes(q) ||
          p.OwnerName.toLowerCase().includes(q) ||
          p.Breed.toLowerCase().includes(q);
        const matchSp = !sp || p.Species === sp;
        return matchQ && matchSp;
      });

      const tbody = document.getElementById("petTableBody");
      if (!filtered.length) {
        tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;padding:24px;color:var(--text-muted);">No matching pets found.</td></tr>`;
        return;
      }

      tbody.innerHTML = filtered
        .map(
          (p) => `
        <tr>
          <td><strong>#${p.PetID}</strong></td>
          <td><strong>${escapeHtml(p.PetName)}</strong></td>
          <td><span class="badge badge-neutral">${escapeHtml(p.Species)}</span></td>
          <td>${escapeHtml(p.Breed)}</td>
          <td>${escapeHtml(p.Gender)}</td>
          <td>${getAgeString(p.DateOfBirth)}</td>
          <td>${escapeHtml(p.OwnerName)}</td>
          <td>${escapeHtml(p.OwnerPhoneNumber)}</td>
          <td style="white-space:nowrap;">
            <button class="btn btn-outline btn-sm" data-view-pet="${p.PetID}">Details</button>
            <button class="btn btn-danger btn-sm" data-del-pet="${p.PetID}">Delete</button>
          </td>
        </tr>`
        )
        .join("");

      tbody.querySelectorAll("[data-view-pet]").forEach((btn) => {
        btn.addEventListener("click", () => showPetDetailModal(Number(btn.dataset.viewPet)));
      });
      tbody.querySelectorAll("[data-del-pet]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = Number(btn.dataset.delPet);
          if (confirm(`Delete pet #${id} and its vaccination records?`)) {
            state.pets = state.pets.filter((p) => p.PetID !== id);
            state.records = state.records.filter((r) => r.PetID !== id);
            saveState();
            showToast(`Pet #${id} removed.`);
            renderRows();
          }
        });
      });
    };

    document.getElementById("petSearch").addEventListener("input", renderRows);
    document.getElementById("petSpeciesFilter").addEventListener("change", renderRows);
    renderRows();
  }

  function showPetDetailModal(petId) {
    const pet = state.pets.find((p) => p.PetID === petId);
    if (!pet) return;
    const recs = state.records.filter((r) => r.PetID === petId);
    openModal(
      `Pet Profile — ${pet.PetName} (#${pet.PetID})`,
      `
      <div class="pet-card-meta" style="margin-bottom:16px;">
        <div><span>Species / Breed</span><strong>${escapeHtml(pet.Species)} — ${escapeHtml(pet.Breed)}</strong></div>
        <div><span>Gender / Age</span><strong>${escapeHtml(pet.Gender)} (${getAgeString(pet.DateOfBirth)})</strong></div>
        <div><span>Date of Birth</span><strong>${escapeHtml(pet.DateOfBirth)}</strong></div>
        <div><span>Colors / Markings</span><strong>${escapeHtml(pet.ColorsAndMarkings)}</strong></div>
        <div><span>Owner Name</span><strong>${escapeHtml(pet.OwnerName)}</strong></div>
        <div><span>Owner Contact</span><strong>${escapeHtml(pet.OwnerPhoneNumber)}</strong></div>
      </div>
      <div style="margin-bottom:16px;">
        <div style="font-size:12px;font-weight:700;color:var(--text-muted);margin-bottom:4px;">NOTES</div>
        <div style="font-size:13.5px;background:var(--surface);padding:10px 12px;border-radius:8px;border:1px solid var(--border);">
          ${escapeHtml(pet.Notes || "No notes recorded.")}
        </div>
      </div>
      <div style="font-size:12px;font-weight:700;color:var(--text-muted);margin-bottom:8px;">VACCINATION HISTORY (${recs.length})</div>
      ${
        recs.length
          ? `<div class="list-stack">
              ${recs
                .map((r) => {
                  const st = getVaccineStatus(r.NextDueDate);
                  return `<div class="list-row-card">
                    <div>
                      <strong>${escapeHtml(r.VaccineName)}</strong> <span style="font-size:12px;color:var(--text-muted);">(Batch: ${escapeHtml(r.BatchNo)})</span>
                      <div style="font-size:12px;color:var(--text-muted);">Given: ${r.DateAdministered} · Next Due: ${r.NextDueDate} · By: ${escapeHtml(r.AdministeredBy)}</div>
                    </div>
                    <span class="badge ${st.cls}">${st.label}</span>
                  </div>`;
                })
                .join("")}
            </div>`
          : `<p style="font-size:13px;color:var(--text-muted);">No vaccination records yet for this pet.</p>`
      }
      `
    );
  }

  function renderVetAddPet(el) {
    const owners = state.users.filter((u) => u.UserRole === "Pet Owner");
    el.innerHTML = `
      <div class="page-header">
        <div>
          <h2>Add Pet Profile</h2>
          <p>Create a new pet record linked to a registered Pet Owner.</p>
        </div>
      </div>

      <form id="addPetForm" class="form-card">
        <div class="form-section-title">Pet Profile Information</div>
        <div class="form-grid">
          <div class="form-group">
            <label for="petOwnerSelect">Pet Owner ID / Account *</label>
            <select id="petOwnerSelect" required>
              <option value="">— Select Pet Owner —</option>
              ${owners
                .map(
                  (o) =>
                    `<option value="${o.UserID}">#${o.UserID} — ${escapeHtml(o.FirstName + " " + o.LastName)} (${escapeHtml(o.UserEmail)})</option>`
                )
                .join("")}
            </select>
          </div>
          <div class="form-group">
            <label for="petName">Pet Name *</label>
            <input type="text" id="petName" placeholder="e.g. Brownie" required />
          </div>
          <div class="form-group">
            <label for="petSpecies">Species *</label>
            <select id="petSpecies" required>
              <option value="Dog">Dog</option>
              <option value="Cat">Cat</option>
            </select>
          </div>
          <div class="form-group">
            <label for="petBreed">Breed *</label>
            <input type="text" id="petBreed" placeholder="e.g. Pomeranian" required />
          </div>
          <div class="form-group">
            <label for="petGender">Gender *</label>
            <select id="petGender" required>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>
          <div class="form-group">
            <label for="petDob">Date of Birth *</label>
            <input type="date" id="petDob" required />
          </div>
          <div class="form-group">
            <label for="petColors">Colors / Markings *</label>
            <input type="text" id="petColors" placeholder="e.g. White with brown spots" required />
          </div>
          <div class="form-group">
            <label for="petOwnerPhone">Owner Contact Information *</label>
            <input type="tel" id="petOwnerPhone" placeholder="e.g. 0917-123-4567" required />
          </div>
          <div class="form-group span-2">
            <label for="petNotes">Notes</label>
            <textarea id="petNotes" placeholder="Allergies, temperament, or medical reminders..."></textarea>
          </div>
        </div>
        <div class="form-actions">
          <button type="reset" class="btn btn-outline">Clear</button>
          <button type="submit" class="btn btn-primary">Save Pet Profile</button>
        </div>
      </form>
    `;

    document.getElementById("addPetForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const ownerId = Number(document.getElementById("petOwnerSelect").value);
      const owner = state.users.find((u) => u.UserID === ownerId);
      const newPet = {
        PetID: nextId(state.pets, "PetID"),
        PetName: document.getElementById("petName").value.trim(),
        OwnerName: owner ? `${owner.FirstName} ${owner.LastName}` : "Unknown",
        Species: document.getElementById("petSpecies").value,
        Breed: document.getElementById("petBreed").value.trim(),
        Gender: document.getElementById("petGender").value,
        DateOfBirth: document.getElementById("petDob").value,
        ColorsAndMarkings: document.getElementById("petColors").value.trim(),
        OwnerPhoneNumber: document.getElementById("petOwnerPhone").value.trim(),
        Notes: document.getElementById("petNotes").value.trim(),
        UserID: ownerId
      };
      state.pets.push(newPet);
      saveState();
      showToast(`Pet "${newPet.PetName}" (#${newPet.PetID}) saved!`);
      navigateTo("vet-pets");
    });
  }

  function renderVetRecordsTable(el) {
    el.innerHTML = `
      <div class="page-header">
        <div>
          <h2>Vaccination Records</h2>
          <p>Review all administered vaccines, batch numbers, and upcoming due dates.</p>
        </div>
        <button class="btn btn-accent" id="btnGoAddRec">+ Add Vaccine Record</button>
      </div>

      <div class="toolbar">
        <input type="text" class="search-input" id="recSearch" placeholder="Search by pet name, vaccine, batch no, or vet..." />
        <select id="recStatusFilter" style="width:auto;">
          <option value="">All Statuses</option>
          <option value="up">Up to Date</option>
          <option value="soon">Due Soon (≤30d)</option>
          <option value="overdue">Overdue</option>
        </select>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Pet Name</th>
              <th>Species</th>
              <th>Vaccine</th>
              <th>Date Given</th>
              <th>Next Due</th>
              <th>Batch No</th>
              <th>Administered By</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody id="recTableBody"></tbody>
        </table>
      </div>
    `;

    document.getElementById("btnGoAddRec").addEventListener("click", () => navigateTo("vet-add-record"));

    const renderRows = () => {
      const q = document.getElementById("recSearch").value.trim().toLowerCase();
      const sf = document.getElementById("recStatusFilter").value;
      const filtered = state.records.filter((r) => {
        const matchQ =
          !q ||
          r.PetName.toLowerCase().includes(q) ||
          r.VaccineName.toLowerCase().includes(q) ||
          r.BatchNo.toLowerCase().includes(q) ||
          r.AdministeredBy.toLowerCase().includes(q);
        const days = getVaccineStatus(r.NextDueDate).days;
        const matchSf =
          !sf ||
          (sf === "overdue" && days < 0) ||
          (sf === "soon" && days >= 0 && days <= 30) ||
          (sf === "up" && days > 30);
        return matchQ && matchSf;
      });

      const tbody = document.getElementById("recTableBody");
      if (!filtered.length) {
        tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;padding:24px;color:var(--text-muted);">No matching vaccination records.</td></tr>`;
        return;
      }

      tbody.innerHTML = filtered
        .map((r) => {
          const st = getVaccineStatus(r.NextDueDate);
          return `
            <tr>
              <td>#${r.RecordID}</td>
              <td><strong>${escapeHtml(r.PetName)}</strong></td>
              <td>${escapeHtml(r.Species)}</td>
              <td><strong>${escapeHtml(r.VaccineName)}</strong></td>
              <td>${r.DateAdministered}</td>
              <td>${r.NextDueDate}</td>
              <td><code>${escapeHtml(r.BatchNo)}</code></td>
              <td>${escapeHtml(r.AdministeredBy)}</td>
              <td><span class="badge ${st.cls}">${st.label}</span></td>
            </tr>`;
        })
        .join("");
    };

    document.getElementById("recSearch").addEventListener("input", renderRows);
    document.getElementById("recStatusFilter").addEventListener("change", renderRows);
    renderRows();
  }

  function renderVetAddRecord(el) {
    const todayStr = new Date().toISOString().slice(0, 10);
    const nextYear = new Date();
    nextYear.setFullYear(nextYear.getFullYear() + 1);
    const nextYearStr = nextYear.toISOString().slice(0, 10);

    el.innerHTML = `
      <div class="page-header">
        <div>
          <h2>Add Vaccine Record</h2>
          <p>Log a newly administered vaccine for any registered pet.</p>
        </div>
      </div>

      <form id="addRecordForm" class="form-card">
        <div class="form-section-title">Pet Information</div>
        <div class="form-grid">
          <div class="form-group span-2">
            <label for="recPetSelect">Select Pet (Pet ID) *</label>
            <select id="recPetSelect" required>
              <option value="">— Choose Registered Pet —</option>
              ${state.pets
                .map(
                  (p) =>
                    `<option value="${p.PetID}">#${p.PetID} — ${escapeHtml(p.PetName)} (${escapeHtml(p.Species)} · ${escapeHtml(p.Breed)} · Owner: ${escapeHtml(p.OwnerName)})</option>`
                )
                .join("")}
            </select>
          </div>
        </div>

        <div class="form-section-title">Vaccination Details</div>
        <div class="form-grid">
          <div class="form-group">
            <label for="recVaccine">Vaccine Name *</label>
            <select id="recVaccine" required>
              ${VACCINES.map((v) => `<option value="${escapeHtml(v)}">${escapeHtml(v)}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label for="recBatch">Batch / Lot No *</label>
            <input type="text" id="recBatch" placeholder="e.g. RB-2026-214" required />
          </div>
          <div class="form-group">
            <label for="recDateGiven">Date Administered *</label>
            <input type="date" id="recDateGiven" value="${todayStr}" required />
          </div>
          <div class="form-group">
            <label for="recNextDue">Next Due Date *</label>
            <input type="date" id="recNextDue" value="${nextYearStr}" required />
          </div>
          <div class="form-group span-2">
            <label for="recAdminBy">Administered By *</label>
            <input type="text" id="recAdminBy" value="${escapeHtml(currentUser.FirstName + " " + currentUser.LastName)}" required />
          </div>
          <div class="form-group span-2">
            <label for="recNotes">Notes</label>
            <textarea id="recNotes" placeholder="Observations, dosage notes, or follow-up instructions..."></textarea>
          </div>
        </div>

        <div class="form-actions">
          <button type="reset" class="btn btn-outline">Clear</button>
          <button type="submit" class="btn btn-primary">Add Record</button>
        </div>
      </form>
    `;

    document.getElementById("addRecordForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const petId = Number(document.getElementById("recPetSelect").value);
      const pet = state.pets.find((p) => p.PetID === petId);
      if (!pet) return;

      const rec = {
        RecordID: nextId(state.records, "RecordID"),
        PetID: pet.PetID,
        PetName: pet.PetName,
        Species: pet.Species,
        Breed: pet.Breed,
        Gender: pet.Gender,
        VaccineName: document.getElementById("recVaccine").value,
        AdministeredBy: document.getElementById("recAdminBy").value.trim(),
        DateAdministered: document.getElementById("recDateGiven").value,
        NextDueDate: document.getElementById("recNextDue").value,
        BatchNo: document.getElementById("recBatch").value.trim(),
        Notes: document.getElementById("recNotes").value.trim(),
        VetID: currentUser.VetID || 1
      };

      state.records.unshift(rec);
      saveState();
      showToast(`${rec.VaccineName} record added for ${pet.PetName}!`);
      navigateTo("vet-records");
    });
  }

  function renderVetReports(el) {
    el.innerHTML = `
      <div class="page-header">
        <div>
          <h2>Vaccination Reports &amp; Analytics</h2>
          <p>Interactive charts mirroring LiveChartsCore views in <code>Pet Reports.cs</code>.</p>
        </div>
      </div>

      <div class="form-card" style="padding:16px 18px;">
        <div class="toolbar" style="margin-bottom:0;">
          <div class="form-group" style="min-width:140px;flex:1;">
            <label for="repSpecies">Species</label>
            <select id="repSpecies">
              <option value="All">All Species</option>
              <option value="Dog">Dog</option>
              <option value="Cat">Cat</option>
            </select>
          </div>
          <div class="form-group" style="min-width:140px;flex:1;">
            <label for="repGender">Gender</label>
            <select id="repGender">
              <option value="All">All Genders</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>
          <div class="form-group" style="min-width:180px;flex:1.3;">
            <label for="repVaccine">Vaccine Filter</label>
            <select id="repVaccine">
              <option value="All">All Vaccines</option>
              ${VACCINES.map((v) => `<option value="${escapeHtml(v)}">${escapeHtml(v)}</option>`).join("")}
            </select>
          </div>
          <div style="align-self:flex-end;">
            <button class="btn btn-primary" id="btnApplyReports">View Charts</button>
          </div>
        </div>
      </div>

      <div class="charts-grid">
        <div class="chart-card">
          <h3>Vaccinations by Vaccine Type</h3>
          <div class="chart-sub" id="barChartSub">Distribution across filtered records</div>
          <div class="chart-canvas-wrap">
            <canvas id="barChartCanvas" width="440" height="240"></canvas>
          </div>
        </div>
        <div class="chart-card">
          <h3>Coverage Status Breakdown</h3>
          <div class="chart-sub" id="pieChartSub">Up to Date vs. Due Soon vs. Overdue</div>
          <div class="chart-canvas-wrap">
            <canvas id="pieChartCanvas" width="320" height="240"></canvas>
          </div>
        </div>
      </div>
    `;

    const drawCharts = () => {
      const sp = document.getElementById("repSpecies").value;
      const gn = document.getElementById("repGender").value;
      const vac = document.getElementById("repVaccine").value;

      const filtered = state.records.filter((r) => {
        return (
          (sp === "All" || r.Species === sp) &&
          (gn === "All" || r.Gender === gn) &&
          (vac === "All" || r.VaccineName === vac)
        );
      });

      document.getElementById("barChartSub").textContent = `Showing ${filtered.length} matching vaccination record(s)`;

      // 1) Bar / Line Hybrid Chart on Canvas
      const c1 = document.getElementById("barChartCanvas");
      const ctx1 = c1.getContext("2d");
      ctx1.clearRect(0, 0, c1.width, c1.height);

      const countsByVac = {};
      filtered.forEach((r) => {
        countsByVac[r.VaccineName] = (countsByVac[r.VaccineName] || 0) + 1;
      });
      const labels = Object.keys(countsByVac);
      const values = Object.values(countsByVac);

      if (!labels.length) {
        ctx1.fillStyle = "#827D7B";
        ctx1.font = "14px Segoe UI";
        ctx1.textAlign = "center";
        ctx1.fillText("No records match the selected filters.", c1.width / 2, c1.height / 2);
      } else {
        const padL = 42, padR = 20, padT = 22, padB = 46;
        const chartW = c1.width - padL - padR;
        const chartH = c1.height - padT - padB;
        const maxV = Math.max(...values, 1);

        // Gridlines
        ctx1.strokeStyle = "#ECE7E3";
        ctx1.lineWidth = 1;
        for (let i = 0; i <= maxV; i++) {
          const y = padT + chartH - (i / maxV) * chartH;
          ctx1.beginPath();
          ctx1.moveTo(padL, y);
          ctx1.lineTo(padL + chartW, y);
          ctx1.stroke();
          ctx1.fillStyle = "#827D7B";
          ctx1.font = "11px Segoe UI";
          ctx1.textAlign = "right";
          ctx1.fillText(String(i), padL - 8, y + 4);
        }

        const slotW = chartW / labels.length;
        const barW = Math.min(46, slotW * 0.56);
        labels.forEach((lbl, idx) => {
          const v = values[idx];
          const bh = (v / maxV) * chartH;
          const x = padL + idx * slotW + (slotW - barW) / 2;
          const y = padT + chartH - bh;

          ctx1.fillStyle = idx % 2 === 0 ? "#A8825F" : "#3F3B3A";
          ctx1.fillRect(x, y, barW, bh);

          ctx1.fillStyle = "#3F3B3A";
          ctx1.font = "bold 12px Segoe UI";
          ctx1.textAlign = "center";
          ctx1.fillText(String(v), x + barW / 2, y - 6);

          ctx1.fillStyle = "#595554";
          ctx1.font = "11px Segoe UI";
          const shortLbl = lbl.length > 10 ? lbl.slice(0, 9) + "…" : lbl;
          ctx1.fillText(shortLbl, x + barW / 2, padT + chartH + 18);
        });
      }

      // 2) Donut Chart on Canvas
      const c2 = document.getElementById("pieChartCanvas");
      const ctx2 = c2.getContext("2d");
      ctx2.clearRect(0, 0, c2.width, c2.height);

      let up = 0, soon = 0, overdue = 0;
      filtered.forEach((r) => {
        const d = getVaccineStatus(r.NextDueDate).days;
        if (d < 0) overdue++;
        else if (d <= 30) soon++;
        else up++;
      });

      const slices = [
        { label: "Up to Date", value: up, color: "#2E7D32" },
        { label: "Due Soon", value: soon, color: "#D97706" },
        { label: "Overdue", value: overdue, color: "#B91C1C" }
      ];
      const total = up + soon + overdue;

      if (total === 0) {
        ctx2.fillStyle = "#827D7B";
        ctx2.font = "14px Segoe UI";
        ctx2.textAlign = "center";
        ctx2.fillText("No data for selected filters.", c2.width / 2, c2.height / 2);
      } else {
        const cx = 115, cy = 120, r = 74;
        let start = -Math.PI / 2;
        slices.forEach((s) => {
          if (!s.value) return;
          const angle = (s.value / total) * Math.PI * 2;
          ctx2.beginPath();
          ctx2.moveTo(cx, cy);
          ctx2.arc(cx, cy, r, start, start + angle);
          ctx2.closePath();
          ctx2.fillStyle = s.color;
          ctx2.fill();
          start += angle;
        });

        // Inner donut hole
        ctx2.beginPath();
        ctx2.arc(cx, cy, 42, 0, Math.PI * 2);
        ctx2.fillStyle = "#FFFFFF";
        ctx2.fill();

        ctx2.fillStyle = "#3F3B3A";
        ctx2.font = "bold 20px Segoe UI";
        ctx2.textAlign = "center";
        ctx2.fillText(String(total), cx, cy + 4);
        ctx2.font = "11px Segoe UI";
        ctx2.fillStyle = "#827D7B";
        ctx2.fillText("Records", cx, cy + 19);

        // Legend
        let ly = 72;
        slices.forEach((s) => {
          ctx2.fillStyle = s.color;
          ctx2.fillRect(208, ly, 12, 12);
          ctx2.fillStyle = "#595554";
          ctx2.font = "12px Segoe UI";
          ctx2.textAlign = "left";
          ctx2.fillText(`${s.label}: ${s.value}`, 226, ly + 10);
          ly += 30;
        });
      }
    };

    document.getElementById("btnApplyReports").addEventListener("click", drawCharts);
    drawCharts();
  }

  function renderVetRegisterOwner(el) {
    el.innerHTML = `
      <div class="page-header">
        <div>
          <h2>Register Pet Owner</h2>
          <p>Create a Pet Owner account so they can view their pets' vaccination records.</p>
        </div>
      </div>

      <form id="regOwnerForm" class="form-card">
        <div class="form-section-title">Pet Owner Account Details</div>
        <div class="form-grid">
          <div class="form-group">
            <label for="ownFirst">First Name *</label>
            <input type="text" id="ownFirst" placeholder="e.g. Elena" required />
          </div>
          <div class="form-group">
            <label for="ownLast">Last Name *</label>
            <input type="text" id="ownLast" placeholder="e.g. Cruz" required />
          </div>
          <div class="form-group">
            <label for="ownEmail">Email Address *</label>
            <input type="email" id="ownEmail" placeholder="e.g. elena.cruz@email.com" required />
          </div>
          <div class="form-group">
            <label for="ownPass">Temporary Password *</label>
            <input type="text" id="ownPass" value="owner123" required />
          </div>
        </div>
        <div class="form-actions">
          <button type="reset" class="btn btn-outline">Clear</button>
          <button type="submit" class="btn btn-primary">Register Pet Owner</button>
        </div>
      </form>
    `;

    document.getElementById("regOwnerForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("ownEmail").value.trim().toLowerCase();
      if (state.users.some((u) => u.UserEmail.toLowerCase() === email)) {
        showToast("An account with that email already exists.");
        return;
      }
      const user = {
        UserID: nextId(state.users, "UserID"),
        FirstName: document.getElementById("ownFirst").value.trim(),
        LastName: document.getElementById("ownLast").value.trim(),
        UserEmail: email,
        UserPassword: document.getElementById("ownPass").value.trim(),
        UserRole: "Pet Owner",
        VetID: null,
        SentPasswordRequest: false,
        SentAccountDeletion: false
      };
      state.users.push(user);
      saveState();
      showToast(`Registered Pet Owner: ${user.FirstName} ${user.LastName} (#${user.UserID})`);
      e.target.reset();
    });
  }

  /* ==================== ADMIN VIEWS ==================== */
  function renderAdminHome(el) {
    const vets = state.users.filter((u) => u.UserRole === "Veterinarian");
    const pwReq = state.users.filter((u) => u.SentPasswordRequest).length;
    const delReq = state.users.filter((u) => u.SentAccountDeletion).length;

    el.innerHTML = `
      <div class="hero-banner">
        <h1>Because every record <span class="hero-accent">matters.</span></h1>
        <p>System Administration — oversee veterinary clinics, licensed veterinarians, and user account requests.</p>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Registered Clinics</div>
          <div class="kpi-value">${state.clinics.length}</div>
          <div class="kpi-sub">Active locations</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Licensed Vets</div>
          <div class="kpi-value">${vets.length}</div>
          <div class="kpi-sub">Verified accounts</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Password Requests</div>
          <div class="kpi-value">${pwReq}</div>
          <div class="kpi-sub">Pending review</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Deletion Requests</div>
          <div class="kpi-value">${delReq}</div>
          <div class="kpi-sub">Pending review</div>
        </div>
      </div>

      <div class="feature-grid">
        <div class="feature-card" data-go="admin-clinics">
          <div class="feature-icon">${ICONS.clinic}</div>
          <h3>View Clinic List</h3>
          <p>Manage and monitor all registered veterinary clinics.</p>
        </div>
        <div class="feature-card" data-go="admin-vets">
          <div class="feature-icon">${ICONS.userPlus}</div>
          <h3>View Veterinarian List</h3>
          <p>Access a complete list of licensed veterinarians.</p>
        </div>
        <div class="feature-card" data-go="admin-pw-req">
          <div class="feature-icon">${ICONS.key}</div>
          <h3>View Requests</h3>
          <p>Review and respond to account password and deletion requests.</p>
        </div>
      </div>
    `;
    el.querySelectorAll("[data-go]").forEach((card) =>
      card.addEventListener("click", () => navigateTo(card.dataset.go))
    );
  }

  function renderAdminClinicList(el) {
    el.innerHTML = `
      <div class="page-header">
        <div>
          <h2>Registered Clinics</h2>
          <p>All veterinary clinics enrolled in the Pet Vaccination Tracker System.</p>
        </div>
        <button class="btn btn-accent" id="btnAddClinic">+ Register Clinic</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Clinic ID</th>
              <th>Clinic Name</th>
              <th>Address</th>
              <th>Zip Code</th>
              <th>Vets Assigned</th>
            </tr>
          </thead>
          <tbody>
            ${state.clinics
              .map((c) => {
                const count = state.vets.filter((v) => v.ClinicID === c.ClinicID).length;
                return `<tr>
                  <td><strong>#${c.ClinicID}</strong></td>
                  <td><strong>${escapeHtml(c.ClinicName)}</strong></td>
                  <td>${escapeHtml(c.Street)}, ${escapeHtml(c.City)}, ${escapeHtml(c.State)}</td>
                  <td>${escapeHtml(c.ZipCode)}</td>
                  <td><span class="badge badge-neutral">${count} vet(s)</span></td>
                </tr>`;
              })
              .join("")}
          </tbody>
        </table>
      </div>
    `;
    document.getElementById("btnAddClinic").addEventListener("click", () => navigateTo("admin-reg-clinic"));
  }

  function renderAdminRegisterClinic(el) {
    el.innerHTML = `
      <div class="page-header">
        <div>
          <h2>Register Clinic</h2>
          <p>Add a new partner veterinary clinic.</p>
        </div>
      </div>
      <form id="regClinicForm" class="form-card">
        <div class="form-section-title">Clinic Information</div>
        <div class="form-grid">
          <div class="form-group span-2">
            <label for="clName">Clinic Name *</label>
            <input type="text" id="clName" placeholder="e.g. Metro Paws Animal Clinic" required />
          </div>
          <div class="form-group">
            <label for="clStreet">Street *</label>
            <input type="text" id="clStreet" placeholder="e.g. 55 Aurora Blvd" required />
          </div>
          <div class="form-group">
            <label for="clCity">City *</label>
            <input type="text" id="clCity" placeholder="e.g. Quezon City" required />
          </div>
          <div class="form-group">
            <label for="clState">Province / Region *</label>
            <input type="text" id="clState" placeholder="e.g. Metro Manila" required />
          </div>
          <div class="form-group">
            <label for="clZip">Zip Code *</label>
            <input type="text" id="clZip" placeholder="e.g. 1109" required />
          </div>
        </div>
        <div class="form-actions">
          <button type="reset" class="btn btn-outline">Clear</button>
          <button type="submit" class="btn btn-primary">Register Clinic</button>
        </div>
      </form>
    `;
    document.getElementById("regClinicForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const cl = {
        ClinicID: nextId(state.clinics, "ClinicID"),
        ClinicName: document.getElementById("clName").value.trim(),
        Street: document.getElementById("clStreet").value.trim(),
        City: document.getElementById("clCity").value.trim(),
        State: document.getElementById("clState").value.trim(),
        ZipCode: document.getElementById("clZip").value.trim()
      };
      state.clinics.push(cl);
      saveState();
      showToast(`Clinic "${cl.ClinicName}" registered!`);
      navigateTo("admin-clinics");
    });
  }

  function renderAdminVetList(el) {
    const vetUsers = state.users.filter((u) => u.UserRole === "Veterinarian");
    el.innerHTML = `
      <div class="page-header">
        <div>
          <h2>Veterinarian List</h2>
          <p>Licensed veterinarians registered across partner clinics.</p>
        </div>
        <button class="btn btn-accent" id="btnAddVet">+ Register Veterinarian</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Vet ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>License Number</th>
              <th>Assigned Clinic</th>
            </tr>
          </thead>
          <tbody>
            ${vetUsers
              .map((u) => {
                const vet = state.vets.find((v) => v.VetID === u.VetID);
                const clinic = vet ? state.clinics.find((c) => c.ClinicID === vet.ClinicID) : null;
                return `<tr>
                  <td><strong>#${u.VetID || u.UserID}</strong></td>
                  <td><strong>${escapeHtml(u.FirstName + " " + u.LastName)}</strong></td>
                  <td>${escapeHtml(u.UserEmail)}</td>
                  <td><code>${escapeHtml(vet ? vet.LicenseNumber : "—")}</code></td>
                  <td>${escapeHtml(clinic ? clinic.ClinicName : "Unassigned")}</td>
                </tr>`;
              })
              .join("")}
          </tbody>
        </table>
      </div>
    `;
    document.getElementById("btnAddVet").addEventListener("click", () => navigateTo("admin-reg-vet"));
  }

  function renderAdminRegisterVet(el) {
    el.innerHTML = `
      <div class="page-header">
        <div>
          <h2>Register Veterinarian</h2>
          <p>Create a licensed veterinarian account and assign them to a clinic.</p>
        </div>
      </div>
      <form id="regVetForm" class="form-card">
        <div class="form-section-title">Veterinarian Details</div>
        <div class="form-grid">
          <div class="form-group">
            <label for="vetFirst">First Name *</label>
            <input type="text" id="vetFirst" placeholder="e.g. Dr. Rafael" required />
          </div>
          <div class="form-group">
            <label for="vetLast">Last Name *</label>
            <input type="text" id="vetLast" placeholder="e.g. Lim" required />
          </div>
          <div class="form-group">
            <label for="vetEmail">Email Address *</label>
            <input type="email" id="vetEmail" placeholder="e.g. dr.lim@pawcare.ph" required />
          </div>
          <div class="form-group">
            <label for="vetLicense">PRC License Number *</label>
            <input type="text" id="vetLicense" placeholder="e.g. PRC-VET-007120" required />
          </div>
          <div class="form-group">
            <label for="vetClinic">Assigned Clinic *</label>
            <select id="vetClinic" required>
              ${state.clinics.map((c) => `<option value="${c.ClinicID}">${escapeHtml(c.ClinicName)}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label for="vetPass">Default Password *</label>
            <input type="text" id="vetPass" value="vet123" required />
          </div>
        </div>
        <div class="form-actions">
          <button type="reset" class="btn btn-outline">Clear</button>
          <button type="submit" class="btn btn-primary">Register Veterinarian</button>
        </div>
      </form>
    `;
    document.getElementById("regVetForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("vetEmail").value.trim().toLowerCase();
      if (state.users.some((u) => u.UserEmail.toLowerCase() === email)) {
        showToast("That email is already registered.");
        return;
      }
      const newVetId = nextId(state.vets, "VetID");
      state.vets.push({
        VetID: newVetId,
        LicenseNumber: document.getElementById("vetLicense").value.trim(),
        ClinicID: Number(document.getElementById("vetClinic").value)
      });
      state.users.push({
        UserID: nextId(state.users, "UserID"),
        FirstName: document.getElementById("vetFirst").value.trim(),
        LastName: document.getElementById("vetLast").value.trim(),
        UserEmail: email,
        UserPassword: document.getElementById("vetPass").value.trim(),
        UserRole: "Veterinarian",
        VetID: newVetId,
        SentPasswordRequest: false,
        SentAccountDeletion: false
      });
      saveState();
      showToast("Veterinarian registered successfully!");
      navigateTo("admin-vets");
    });
  }

  function renderAdminPasswordRequests(el) {
    const reqs = state.users.filter((u) => u.SentPasswordRequest);
    el.innerHTML = `
      <div class="page-header">
        <div>
          <h2>Password Reset Requests</h2>
          <p>Approve password resets submitted from the login screen.</p>
        </div>
      </div>
      <div class="list-stack">
        ${
          reqs.length
            ? reqs
                .map(
                  (u) => `
                <div class="list-row-card">
                  <div>
                    <strong>${escapeHtml(u.FirstName + " " + u.LastName)}</strong>
                    <span class="badge badge-neutral" style="margin-left:6px;">${escapeHtml(u.UserRole)}</span>
                    <div style="font-size:12.5px;color:var(--text-muted);">${escapeHtml(u.UserEmail)}</div>
                  </div>
                  <div style="display:flex;gap:8px;">
                    <button class="btn btn-accent btn-sm" data-reset-pw="${u.UserID}">Reset to Default</button>
                    <button class="btn btn-outline btn-sm" data-dismiss-pw="${u.UserID}">Dismiss</button>
                  </div>
                </div>`
                )
                .join("")
            : `<div class="form-card" style="text-align:center;color:var(--text-muted);">No pending password reset requests.</div>`
        }
      </div>
    `;
    el.querySelectorAll("[data-reset-pw]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const u = state.users.find((x) => x.UserID === Number(btn.dataset.resetPw));
        if (u) {
          u.UserPassword = "password123";
          u.SentPasswordRequest = false;
          saveState();
          showToast(`Password for ${u.UserEmail} reset to "password123".`);
          renderSidebar();
          renderAdminPasswordRequests(el);
        }
      })
    );
    el.querySelectorAll("[data-dismiss-pw]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const u = state.users.find((x) => x.UserID === Number(btn.dataset.dismissPw));
        if (u) {
          u.SentPasswordRequest = false;
          saveState();
          showToast("Request dismissed.");
          renderSidebar();
          renderAdminPasswordRequests(el);
        }
      })
    );
  }

  function renderAdminDeletionRequests(el) {
    const reqs = state.users.filter((u) => u.SentAccountDeletion);
    el.innerHTML = `
      <div class="page-header">
        <div>
          <h2>Account Deletion Requests</h2>
          <p>Review users who requested account removal via Account Settings.</p>
        </div>
      </div>
      <div class="list-stack">
        ${
          reqs.length
            ? reqs
                .map(
                  (u) => `
                <div class="list-row-card">
                  <div>
                    <strong>${escapeHtml(u.FirstName + " " + u.LastName)}</strong>
                    <span class="badge badge-danger" style="margin-left:6px;">Deletion Requested</span>
                    <div style="font-size:12.5px;color:var(--text-muted);">${escapeHtml(u.UserEmail)} · ${escapeHtml(u.UserRole)}</div>
                  </div>
                  <div style="display:flex;gap:8px;">
                    <button class="btn btn-danger btn-sm" data-approve-del="${u.UserID}">Delete Account</button>
                    <button class="btn btn-outline btn-sm" data-reject-del="${u.UserID}">Reject</button>
                  </div>
                </div>`
                )
                .join("")
            : `<div class="form-card" style="text-align:center;color:var(--text-muted);">No pending account deletion requests.</div>`
        }
      </div>
    `;
    el.querySelectorAll("[data-approve-del]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.approveDel);
        state.users = state.users.filter((u) => u.UserID !== id);
        state.pets = state.pets.filter((p) => p.UserID !== id);
        saveState();
        showToast("User account deleted.");
        renderSidebar();
        renderAdminDeletionRequests(el);
      })
    );
    el.querySelectorAll("[data-reject-del]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const u = state.users.find((x) => x.UserID === Number(btn.dataset.rejectDel));
        if (u) {
          u.SentAccountDeletion = false;
          saveState();
          showToast("Deletion request rejected.");
          renderSidebar();
          renderAdminDeletionRequests(el);
        }
      })
    );
  }

  /* ==================== PET OWNER VIEWS ==================== */
  function renderOwnerHome(el) {
    const myPets = state.pets.filter((p) => p.UserID === currentUser.UserID);
    const myPetIds = new Set(myPets.map((p) => p.PetID));
    const myRecs = state.records.filter((r) => myPetIds.has(r.PetID));
    const upcoming = myRecs.filter((r) => getVaccineStatus(r.NextDueDate).days <= 30);

    el.innerHTML = `
      <div class="hero-banner">
        <h1>Because every record <span class="hero-accent">matters.</span></h1>
        <p>Welcome, <strong>${escapeHtml(currentUser.FirstName)}</strong>! Keep your pets healthy and stay ahead of upcoming vaccinations.</p>
      </div>

      ${
        upcoming.length
          ? `<div class="form-card" style="margin-bottom:20px;border-left:4px solid var(--accent);background:#FDFBF8;">
              <div style="font-size:13px;font-weight:700;color:var(--dark);margin-bottom:6px;">Upcoming / Overdue Vaccination Reminders</div>
              ${upcoming
                .map((r) => {
                  const st = getVaccineStatus(r.NextDueDate);
                  return `<div style="display:flex;justify-content:space-between;align-items:center;padding:5px 0;font-size:13px;">
                    <span><strong>${escapeHtml(r.PetName)}</strong> — ${escapeHtml(r.VaccineName)} (Due: ${r.NextDueDate})</span>
                    <span class="badge ${st.cls}">${st.label}</span>
                  </div>`;
                })
                .join("")}
            </div>`
          : ""
      }

      <div class="feature-grid">
        <div class="feature-card" data-go="owner-pets">
          <div class="feature-icon">${ICONS.pets}</div>
          <h3>View Pet Profiles</h3>
          <p>Easily access your pet's basic information in one place.</p>
        </div>
        <div class="feature-card" data-go="owner-pets">
          <div class="feature-icon">${ICONS.syringe}</div>
          <h3>View Pet Records</h3>
          <p>Stay updated with your pet's complete vaccination history.</p>
        </div>
        <div class="feature-card" id="ownerCardInbox">
          <div class="feature-icon">${ICONS.info}</div>
          <h3>View Inbox</h3>
          <p>Receive important updates, reminders, and messages.</p>
        </div>
      </div>
    `;
    el.querySelectorAll("[data-go]").forEach((card) =>
      card.addEventListener("click", () => navigateTo(card.dataset.go))
    );
    document.getElementById("ownerCardInbox").addEventListener("click", openInboxModal);
  }

  function renderOwnerPets(el) {
    const myPets = state.pets.filter((p) => p.UserID === currentUser.UserID);
    el.innerHTML = `
      <div class="page-header">
        <div>
          <h2>My Pet Profiles</h2>
          <p>Select a pet to view its complete vaccination history.</p>
        </div>
      </div>

      ${
        myPets.length
          ? `<div class="pet-cards-grid">
              ${myPets
                .map((p) => {
                  const recs = state.records.filter((r) => r.PetID === p.PetID);
                  const emoji = p.Species === "Cat" ? "🐱" : "🐶";
                  return `
                  <div class="pet-card">
                    <div class="pet-card-top">
                      <div class="pet-avatar">${emoji}</div>
                      <div>
                        <h3 style="color:var(--dark);font-size:18px;">${escapeHtml(p.PetName)}</h3>
                        <div style="font-size:12.5px;color:var(--text-muted);">${escapeHtml(p.Species)} · ${escapeHtml(p.Breed)}</div>
                      </div>
                    </div>
                    <div class="pet-card-meta">
                      <div><span>Gender</span><strong>${escapeHtml(p.Gender)}</strong></div>
                      <div><span>Age</span><strong>${getAgeString(p.DateOfBirth)}</strong></div>
                      <div><span>Colors</span><strong>${escapeHtml(p.ColorsAndMarkings)}</strong></div>
                      <div><span>Vaccines Logged</span><strong>${recs.length} record(s)</strong></div>
                    </div>
                    <button class="btn btn-primary btn-block" data-owner-pet="${p.PetID}">View Vaccination History</button>
                  </div>`;
                })
                .join("")}
            </div>`
          : `<div class="form-card" style="text-align:center;color:var(--text-muted);">No pets registered under your account yet. Ask your veterinarian to add your pet!</div>`
      }
    `;
    el.querySelectorAll("[data-owner-pet]").forEach((btn) =>
      btn.addEventListener("click", () => showPetDetailModal(Number(btn.dataset.ownerPet)))
    );
  }

  /* ==================== ABOUT US ==================== */
  function renderAboutUs(el) {
    el.innerHTML = `
      <div class="page-header">
        <div>
          <h2>About Us</h2>
          <p>Pet Vaccination Tracker System — Object-Oriented Programming Course Project</p>
        </div>
      </div>

      <p style="font-size:14px;line-height:1.65;color:var(--text);">
        The <strong>Pet Vaccination Tracker System</strong> is a C# Windows Forms and SQL Server application developed by second-year
        Bachelor of Science in Information Technology students (Section 2) from the
        <strong>Polytechnic University of the Philippines – Quezon City Branch</strong>.
        This interactive web preview faithfully showcases the desktop system's three role-based portals, vaccination tracking, analytics, and messaging workflows.
      </p>

      <div class="about-mv-grid">
        <div class="about-box">
          <h3>Mission</h3>
          <p style="font-size:13.5px;line-height:1.6;">
            To help pet owners and veterinarians track pet vaccinations easily by providing a simple, reliable, and user-friendly system that promotes responsible pet care.
          </p>
        </div>
        <div class="about-box">
          <h3>Vision</h3>
          <p style="font-size:13.5px;line-height:1.6;">
            To build a healthier and safer world for pets through technology that supports timely and complete vaccination.
          </p>
        </div>
      </div>

      <h3 style="font-size:15px;color:var(--dark);margin-top:8px;">Development Team (PUP–QC BSIT Section 2)</h3>
      <div class="team-grid">
        ${TEAM_MEMBERS.map(
          (m) => `
          <div class="team-member">
            <strong>${escapeHtml(m.name)}</strong>
            <span>${escapeHtml(m.role)}</span>
          </div>`
        ).join("")}
      </div>
    `;
  }

  /* ==================== MODALS: INBOX, SETTINGS, RESET PASSWORD ==================== */
  function openInboxModal() {
    if (!currentUser) return;
    const inbox = state.emails.filter((e) => e.UserID === currentUser.UserID && !e.IsDeleted);
    const recipients = state.users.filter((u) => u.UserID !== currentUser.UserID && u.UserRole !== "Admin");

    openModal(
      `Inbox — ${currentUser.FirstName} ${currentUser.LastName}`,
      `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <span style="font-size:13px;color:var(--text-muted);">${inbox.length} message(s)</span>
        <button class="btn btn-accent btn-sm" id="btnToggleCompose">+ Compose Message</button>
      </div>

      <form id="composeForm" class="form-card hidden" style="margin-bottom:16px;padding:14px;">
        <div class="form-group" style="margin-bottom:10px;">
          <label for="msgTo">To *</label>
          <select id="msgTo" required>
            ${recipients
              .map((u) => `<option value="${u.UserID}">${escapeHtml(u.FirstName + " " + u.LastName)} (${u.UserRole})</option>`)
              .join("")}
          </select>
        </div>
        <div class="form-group" style="margin-bottom:10px;">
          <label for="msgSubject">Subject *</label>
          <input type="text" id="msgSubject" placeholder="Subject..." required />
        </div>
        <div class="form-group" style="margin-bottom:10px;">
          <label for="msgBody">Message *</label>
          <textarea id="msgBody" placeholder="Write your message..." required></textarea>
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary btn-sm">Send Message</button>
        </div>
      </form>

      <div class="list-stack" id="inboxList">
        ${
          inbox.length
            ? inbox
                .map(
                  (m) => `
                <div class="list-row-card ${m.IsRead ? "" : "unread"}" style="flex-direction:column;align-items:stretch;">
                  <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;">
                    <strong>${escapeHtml(m.Title)}</strong>
                    <span style="font-size:11.5px;color:var(--text-muted);">${escapeHtml(m.DateAndTimeEmailSent)}</span>
                  </div>
                  <div style="font-size:12px;color:var(--accent-hover);">From: ${escapeHtml(m.FromUser)}</div>
                  <p style="font-size:13px;line-height:1.5;">${escapeHtml(m.Body)}</p>
                </div>`
                )
                .join("")
            : `<p style="text-align:center;color:var(--text-muted);padding:16px;">Your inbox is empty.</p>`
        }
      </div>
      `
    );

    // Mark all as read when opened
    inbox.forEach((m) => (m.IsRead = true));
    saveState();
    updateInboxBadge();

    document.getElementById("btnToggleCompose").addEventListener("click", () => {
      document.getElementById("composeForm").classList.toggle("hidden");
    });

    document.getElementById("composeForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const now = new Date();
      const stamp = now.toISOString().slice(0, 10) + " " + now.toTimeString().slice(0, 5);
      state.emails.unshift({
        EmailID: nextId(state.emails, "EmailID"),
        Title: document.getElementById("msgSubject").value.trim(),
        Body: document.getElementById("msgBody").value.trim(),
        FromUser: `${currentUser.FirstName} ${currentUser.LastName}`,
        WrittenByUserID: currentUser.UserID,
        UserID: Number(document.getElementById("msgTo").value),
        DateAndTimeEmailSent: stamp,
        IsRead: false,
        IsDeleted: false
      });
      saveState();
      showToast("Message sent!");
      closeModal();
    });
  }

  function openSettingsModal() {
    if (!currentUser) return;
    openModal(
      "Account Settings",
      `
      <form id="settingsForm" class="form-grid" style="margin-bottom:14px;">
        <div class="form-group">
          <label for="setFirst">First Name</label>
          <input type="text" id="setFirst" value="${escapeHtml(currentUser.FirstName)}" required />
        </div>
        <div class="form-group">
          <label for="setLast">Last Name</label>
          <input type="text" id="setLast" value="${escapeHtml(currentUser.LastName)}" required />
        </div>
        <div class="form-group span-2">
          <label for="setPass">New Password (leave blank to keep current)</label>
          <input type="password" id="setPass" placeholder="Enter new password" />
        </div>
        <div class="span-2" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          ${
            currentUser.UserRole !== "Admin"
              ? `<button type="button" class="btn btn-danger btn-sm" id="btnReqDeletion">Request Account Deletion</button>`
              : `<span></span>`
          }
          <button type="submit" class="btn btn-primary">Save Changes</button>
        </div>
      </form>
      `
    );

    document.getElementById("settingsForm").addEventListener("submit", (e) => {
      e.preventDefault();
      currentUser.FirstName = document.getElementById("setFirst").value.trim();
      currentUser.LastName = document.getElementById("setLast").value.trim();
      const newPw = document.getElementById("setPass").value.trim();
      if (newPw) currentUser.UserPassword = newPw;
      saveState();
      document.getElementById("lblLoggedInAs").textContent = `${currentUser.FirstName} ${currentUser.LastName}`;
      showToast("Account settings updated.");
      closeModal();
    });

    const delBtn = document.getElementById("btnReqDeletion");
    if (delBtn) {
      delBtn.addEventListener("click", () => {
        currentUser.SentAccountDeletion = true;
        saveState();
        showToast("Deletion request sent to Admin for review.");
        closeModal();
      });
    }
  }

  function openResetPasswordModal() {
    openModal(
      "Request Password Reset",
      `
      <form id="resetPwForm">
        <p style="font-size:13.5px;margin-bottom:14px;color:var(--text);">
          Enter your registered email address. Your request will appear in the <strong>Admin Portal → Password Requests</strong> queue.
        </p>
        <div class="form-group" style="margin-bottom:14px;">
          <label for="resetEmail">Registered Email Address</label>
          <input type="email" id="resetEmail" placeholder="e.g. maria.santos@email.com" required />
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary">Submit Request</button>
        </div>
      </form>
      `
    );

    document.getElementById("resetPwForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("resetEmail").value.trim().toLowerCase();
      const user = state.users.find((u) => u.UserEmail.toLowerCase() === email);
      if (!user) {
        showToast("No account found with that email address.");
        return;
      }
      user.SentPasswordRequest = true;
      saveState();
      showToast("Password reset request submitted to Admin!");
      closeModal();
    });
  }

  /* -------------------- EVENT WIRING -------------------- */
  function init() {
    // Login submit
    document.getElementById("loginForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value.trim().toLowerCase();
      const pass = document.getElementById("loginPassword").value.trim();
      const user = state.users.find(
        (u) => u.UserEmail.toLowerCase() === email && u.UserPassword === pass
      );
      if (user) {
        document.getElementById("loginError").classList.add("hidden");
        showToast(`Welcome ${user.FirstName} ${user.LastName}!`);
        loginAsUser(user);
      } else {
        document.getElementById("loginError").classList.remove("hidden");
      }
    });

    // Show/hide password
    document.getElementById("toggleLoginPass").addEventListener("click", () => {
      const inp = document.getElementById("loginPassword");
      inp.type = inp.type === "password" ? "text" : "password";
    });

    // Request password reset
    document.getElementById("btnOpenResetPass").addEventListener("click", openResetPasswordModal);

    // Quick-login chips on AuthForm
    document.querySelectorAll("[data-demo-login]").forEach((btn) => {
      btn.addEventListener("click", () => quickSwitchRole(btn.dataset.demoLogin));
    });

    // Top demo bar buttons
    document.querySelectorAll("[data-quick-role]").forEach((btn) => {
      btn.addEventListener("click", () => quickSwitchRole(btn.dataset.quickRole));
    });

    document.getElementById("btnResetDemo").addEventListener("click", () => {
      state = createSeedState();
      saveState();
      showToast("Sample demo data restored.");
      if (currentUser) {
        const refreshed = state.users.find((u) => u.UserEmail === currentUser.UserEmail) || state.users[1];
        loginAsUser(refreshed);
      }
    });

    document.getElementById("btnHideDemoBar").addEventListener("click", () => {
      document.getElementById("demoBar").classList.add("hidden");
      document.getElementById("btnShowDemoBar").classList.remove("hidden");
    });

    document.getElementById("btnShowDemoBar").addEventListener("click", () => {
      document.getElementById("demoBar").classList.remove("hidden");
      document.getElementById("btnShowDemoBar").classList.add("hidden");
    });

    // App shell topbar & logout
    document.getElementById("btnTopInbox").addEventListener("click", openInboxModal);
    document.getElementById("btnTopSettings").addEventListener("click", openSettingsModal);
    document.getElementById("btnTopExit").addEventListener("click", showAuthView);
    document.getElementById("btnSidebarLogout").addEventListener("click", showAuthView);

    // Modal close
    document.getElementById("modalClose").addEventListener("click", closeModal);
    document.getElementById("modalBackdrop").addEventListener("click", (e) => {
      if (e.target === e.currentTarget) closeModal();
    });

    showAuthView();
  }

  function quickSwitchRole(role) {
    if (role === "login") {
      showAuthView();
      return;
    }
    const targetRole = role === "vet" ? "Veterinarian" : role === "admin" ? "Admin" : "Pet Owner";
    const user = state.users.find((u) => u.UserRole === targetRole);
    if (user) {
      document.getElementById("loginEmail").value = user.UserEmail;
      document.getElementById("loginPassword").value = user.UserPassword;
      loginAsUser(user);
    }
  }

  init();
})();
