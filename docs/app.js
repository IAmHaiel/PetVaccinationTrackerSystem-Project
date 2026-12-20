/* ============================================================================
   Pet Vaccination Tracker System — Faithful WinForms Web Preview
   Replicates the exact WinForms screens, assets, labels, and flows:
     - AuthForm (400 x 480) + AuthRequestPasswordChange
     - MainFormVet (1000 x 640):
         HomePanel, TablePetProfile, PetProfilePanelVet,
         TablePetRecords, VaccineRecordsPanelVet, Pet_Reports,
         RegisterPetOwnerPanel, PetOwner_AboutUs, InboxForm, UserSettings
     - AdminForm (1000 x 640):
         HomePanelAdmin, RegisteredClinicPanel, RegisteredVetPanel,
         AdminRegisterClinicUsCo, AdminRegisterVetUsCo,
         PasswordRequestsForm, DeletionRequestsForm, PetOwner_AboutUs, AdminSettingsForm
     - PetOwnerForm (1000 x 640):
         HomePanelPetOwner, PetOwner_PetProfile (+ PetOwner_PetProfileInstance),
         PetOwner_AboutUs, InboxForm, UserSettings
   ============================================================================ */

(() => {
  const STORAGE_KEY = "pvts_winforms_demo_v2";

  const VACCINES = [
    "Rabies", "DHPP", "5-in-1", "6-in-1", "Canine Parvovirus",
    "Canine Distemper", "Canine Hepatitis", "Leptospirosis", "Bordetella",
    "Canine Influenza", "Lyme Disease", "Coronavirus (CCV)", "FVRCP",
    "FVR", "Calicivirus", "Panleukopenia", "FeLV (Feline Leukemia)",
    "FIV (Feline Immunodeficiency Virus)", "Chlamydia",
    "Myxomatosis (Rabbit)", "RHDV1 (Rabbit)", "RHDV2 (Rabbit)"
  ];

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
          FirstName: "Admin",
          LastName: "",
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
          Notes: "Friendly, slightly shy during injections.",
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
          Notes: "Active outdoor dog. Annual rabies booster required.",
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
          Notes: "Prefers quiet morning appointments.",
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
          Notes: "Healthy weight (29 kg).",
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
          DateAdministered: fmt(0),
          NextDueDate: fmt(365),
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
          Notes: "Annual booster due soon.",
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
          DateAdministered: fmt(0),
          NextDueDate: fmt(365),
          BatchNo: "RB-2026-102",
          Notes: "Annual rabies vaccination completed.",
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
          VaccineName: "Rabies",
          AdministeredBy: "Dr. Stephanie Calawod",
          DateAdministered: fmt(-3),
          NextDueDate: fmt(362),
          BatchNo: "RB-2026-304",
          Notes: "Annual booster complete.",
          VetID: 1
        }
      ],
      emails: [
        {
          EmailID: 1,
          Title: "Upcoming 5-in-1 Booster Reminder for Mochi",
          Body: "Hi Maria, this is a reminder that Mochi's annual 5-in-1 booster is due in 10 days at PawCare Veterinary Clinic.",
          FromUser: "Dr. Stephanie Calawod",
          WrittenByUserID: 2,
          UserID: 4,
          DateAndTimeEmailSent: fmt(-1) + " 09:30",
          IsRead: false,
          IsDeleted: false
        },
        {
          EmailID: 2,
          Title: "Thank you for updating Kopi's record",
          Body: "Hi Dr. Calawod, thank you for updating Kopi's vaccination record. We will visit next week for Mochi's booster.",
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

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function nextId(arr, key) {
    return arr.reduce((m, item) => Math.max(m, item[key] || 0), 0) + 1;
  }

  function getClinicForUser(user) {
    if (!user || !user.VetID) return null;
    const vet = state.vets.find((v) => v.VetID === user.VetID);
    return vet ? state.clinics.find((c) => c.ClinicID === vet.ClinicID) || null : null;
  }

  function showToast(msg) {
    const wrap = document.getElementById("toastContainer");
    wrap.innerHTML = `<div class="wf-toast">${esc(msg)}</div>`;
    setTimeout(() => {
      wrap.innerHTML = "";
    }, 2800);
  }

  function openModal(title, html) {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalBody").innerHTML = html;
    document.getElementById("modalBackdrop").classList.remove("hidden");
  }

  function closeModal() {
    document.getElementById("modalBackdrop").classList.add("hidden");
  }

  /* ==================== AUTH & SESSION ==================== */
  function showAuthView() {
    currentUser = null;
    document.getElementById("authView").classList.remove("hidden");
    document.getElementById("appShell").classList.add("hidden");
    document.getElementById("loginError").classList.add("hidden");
    updateDemoBar("login");
  }

  function updateDemoBar(roleKey) {
    document.querySelectorAll("[data-quick-role]").forEach((b) => {
      b.classList.toggle("active", b.dataset.quickRole === roleKey);
    });
  }

  function loginAsUser(user) {
    currentUser = user;
    document.getElementById("authView").classList.add("hidden");
    document.getElementById("appShell").classList.remove("hidden");

    const topbarInfo = document.getElementById("topbarInfo");
    const inboxBtn = document.getElementById("btnTopInbox");
    const avatarBox = document.getElementById("sidebarAvatarBox");

    if (user.UserRole === "Veterinarian") {
      const clinic = getClinicForUser(user);
      topbarInfo.innerHTML = `
        <span class="wf-tb-row-vet-lbl1">Clinic:</span>
        <span class="wf-tb-row-vet-val1">${esc(clinic ? clinic.ClinicName : "Clinic A")}</span>
        <span class="wf-tb-row-vet-lbl2">Logged In As:</span>
        <span class="wf-tb-row-vet-val2">${esc(user.FirstName + " " + user.LastName)}</span>
      `;
      inboxBtn.classList.remove("hidden");
      avatarBox.classList.remove("tall");
      updateDemoBar("vet");
    } else if (user.UserRole === "Admin") {
      topbarInfo.innerHTML = `
        <span class="wf-tb-single-lbl">Logged In As:</span>
        <span class="wf-tb-single-val">Admin</span>
      `;
      inboxBtn.classList.add("hidden");
      avatarBox.classList.remove("tall");
      updateDemoBar("admin");
    } else {
      topbarInfo.innerHTML = `
        <span class="wf-tb-single-lbl">Logged In As:</span>
        <span class="wf-tb-single-val">${esc(user.FirstName + " " + user.LastName)}</span>
      `;
      inboxBtn.classList.remove("hidden");
      avatarBox.classList.add("tall");
      updateDemoBar("owner");
    }

    currentTab = "home";
    renderSidebar();
    updateInboxBadge();
    renderCurrentTab();
  }

  function updateInboxBadge() {
    const dot = document.getElementById("inboxBadge");
    if (!currentUser) return;
    const unread = state.emails.some(
      (e) => e.UserID === currentUser.UserID && !e.IsDeleted && !e.IsRead
    );
    dot.classList.toggle("hidden", !unread);
  }

  /* ==================== SIDEBAR (EXACT BUTTON ORDER & TEXTS) ==================== */
  function getNavItems() {
    if (currentUser.UserRole === "Veterinarian") {
      return [
        { id: "home", label: "Home" },
        { id: "vet-pets", label: "Pet Profiles" },
        { id: "vet-add-pet", label: "Add Pet Profile" },
        { id: "vet-records", label: "Vaccine Records" },
        { id: "vet-add-record", label: "Add Vaccine Record" },
        { id: "vet-reports", label: "Vaccine Reports" },
        { id: "vet-reg-owner", label: "Register Pet Owner" },
        { id: "about", label: "About Us" }
      ];
    }
    if (currentUser.UserRole === "Admin") {
      return [
        { id: "home", label: "Home" },
        { id: "admin-clinics", label: "Clinic List" },
        { id: "admin-vets", label: "Veterinarian List" },
        { id: "admin-reg-clinic", label: "Register Clinic" },
        { id: "admin-reg-vet", label: "Register Veterinarian" },
        { id: "admin-pw-req", label: "Password Requests" },
        { id: "admin-del-req", label: "Deletion Requests" },
        { id: "about", label: "About Us" }
      ];
    }
    return [
      { id: "home", label: "Home", tall: true },
      { id: "owner-pets", label: "Pet Profiles", tall: true },
      { id: "about", label: "About Us", tall: true }
    ];
  }

  function renderSidebar() {
    const nav = document.getElementById("sidebarNav");
    nav.innerHTML = getNavItems()
      .map(
        (item) =>
          `<button type="button" class="wf-nav-btn ${item.tall ? "tall" : ""} ${
            currentTab === item.id ? "active" : ""
          }" data-tab="${item.id}">${esc(item.label)}</button>`
      )
      .join("");

    nav.querySelectorAll(".wf-nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => navigateTo(btn.dataset.tab));
    });
  }

  function navigateTo(tabId) {
    currentTab = tabId;
    renderSidebar();
    renderCurrentTab();
  }

  function renderCurrentTab() {
    const el = document.getElementById("appContent");
    switch (currentTab) {
      case "home":
        if (currentUser.UserRole === "Veterinarian") renderVetHome(el);
        else if (currentUser.UserRole === "Admin") renderAdminHome(el);
        else renderOwnerHome(el);
        break;
      case "vet-pets": renderVetPetsTable(el); break;
      case "vet-add-pet": renderVetAddPet(el); break;
      case "vet-records": renderVetRecordsTable(el); break;
      case "vet-add-record": renderVetAddRecord(el); break;
      case "vet-reports": renderVetReports(el); break;
      case "vet-reg-owner": renderVetRegisterOwner(el); break;
      case "admin-clinics": renderAdminClinicList(el); break;
      case "admin-vets": renderAdminVetList(el); break;
      case "admin-reg-clinic": renderAdminRegisterClinic(el); break;
      case "admin-reg-vet": renderAdminRegisterVet(el); break;
      case "admin-pw-req": renderAdminPasswordRequests(el); break;
      case "admin-del-req": renderAdminDeletionRequests(el); break;
      case "owner-pets": renderOwnerPetsTable(el); break;
      case "about": renderAboutUs(el); break;
    }
  }

  /* ==================== HOME PANELS (1:1 ORIGINAL) ==================== */
  function renderVetHome(el) {
    el.innerHTML = `
      <div class="wf-home-banner">
        <img src="assets/HomePanel__homePanelBanner.Image.png" alt="Vaccinate with Care. Track with Love." />
      </div>
      <div class="wf-home-cards">
        <div class="wf-home-card c1" data-go="vet-pets">
          <div class="wf-home-card-img">
            <img src="assets/HomePanel__homePanelPB1.Image.png" alt="View Pet Profiles" />
          </div>
          <h3>View Pet Profiles</h3>
          <p>Keep each pet's information<br/>organized and updated.</p>
        </div>
        <div class="wf-home-card c2" data-go="vet-records">
          <div class="wf-home-card-img">
            <img src="assets/HomePanel__homePanelPB2.Image.png" alt="View Vaccine Records" />
          </div>
          <h3>View Vaccine Records</h3>
          <p>Record and review all vaccines<br/>given to each pet.</p>
        </div>
        <div class="wf-home-card c3" data-go="vet-reports">
          <div class="wf-home-card-img">
            <img src="assets/HomePanel__homePanelPB3.Image.png" alt="View Vaccine Reports" />
          </div>
          <h3>View Vaccine Reports</h3>
          <p>Get insights for monitoring<br/>progress and coverage.</p>
        </div>
      </div>
    `;
    el.querySelectorAll("[data-go]").forEach((c) =>
      c.addEventListener("click", () => navigateTo(c.dataset.go))
    );
  }

  function renderAdminHome(el) {
    el.innerHTML = `
      <div class="wf-home-banner">
        <img src="assets/HomePanelAdmin__pictureBox1.Image.png" alt="Admin Home Banner" />
      </div>
      <div class="wf-home-cards">
        <div class="wf-home-card c1" data-go="admin-clinics">
          <div class="wf-home-card-img contain">
            <img src="assets/HomePanelAdmin__pictureBox2.Image.png" alt="View Clinic List" />
          </div>
          <h3>View Clinic List</h3>
          <p>Manage and monitor all<br/>registered veterinary clinics.</p>
        </div>
        <div class="wf-home-card c2" data-go="admin-vets">
          <div class="wf-home-card-img">
            <img src="assets/HomePanelAdmin__pictureBox3.Image.png" alt="View Veterinarian List" />
          </div>
          <h3>View Veterinarian List</h3>
          <p>Access a complete list of licensed<br/>veterinarians.</p>
        </div>
        <div class="wf-home-card c3" data-go="admin-pw-req">
          <div class="wf-home-card-img contain">
            <img src="assets/HomePanelAdmin__pictureBox4.Image.png" alt="View Requests" />
          </div>
          <h3>View Requests</h3>
          <p>Review and respond to account<br/>registration and service requests.</p>
        </div>
      </div>
    `;
    el.querySelectorAll("[data-go]").forEach((c) =>
      c.addEventListener("click", () => navigateTo(c.dataset.go))
    );
  }

  function renderOwnerHome(el) {
    el.innerHTML = `
      <div class="wf-home-banner">
        <img src="assets/HomePanelPetOwner__pictureBox1.Image.png" alt="Pet Owner Home Banner" />
      </div>
      <div class="wf-home-cards">
        <div class="wf-home-card c1" data-go="owner-pets">
          <div class="wf-home-card-img">
            <img src="assets/HomePanelPetOwner__pictureBox2.Image.png" alt="View Pet Profiles" />
          </div>
          <h3>View Pet Profiles</h3>
          <p>Easily access your pet’s basic<br/>information in one place.</p>
        </div>
        <div class="wf-home-card c2" data-go="owner-pets">
          <div class="wf-home-card-img">
            <img src="assets/HomePanelPetOwner__pictureBox3.Image.png" alt="View Pet Records" />
          </div>
          <h3>View Pet Records</h3>
          <p>Stay updated with your pet’s<br/>complete vaccination history.</p>
        </div>
        <div class="wf-home-card c3" id="ownerHomeInbox">
          <div class="wf-home-card-img contain">
            <img src="assets/HomePanelPetOwner__pictureBox4.Image.png" alt="View Inbox" />
          </div>
          <h3>View Inbox</h3>
          <p>Receive important updates,<br/>reminders, and messages.</p>
        </div>
      </div>
    `;
    el.querySelectorAll("[data-go]").forEach((c) =>
      c.addEventListener("click", () => navigateTo(c.dataset.go))
    );
    document.getElementById("ownerHomeInbox").addEventListener("click", openInboxModal);
  }

  /* ==================== VETERINARIAN PANELS ==================== */
  function renderVetPetsTable(el) {
    el.innerHTML = `
      <div class="wf-banner-150">
        <img src="assets/TablePetProfile__pictureBox1.Image.png" alt="Registered Pet Profiles Overview" />
      </div>
      <div class="wf-table-toolbar">
        <label for="txtSearchPet">Filter and Search:</label>
        <input class="wf-input" id="txtSearchPet" style="width:390px;" placeholder="Search pet name, owner, or breed..." />
        <select class="wf-select" id="cmbSpecies" style="width:121px;">
          <option value="">All Species</option>
          <option value="Dog">Dog</option>
          <option value="Cat">Cat</option>
        </select>
        <button type="button" class="wf-btn-dark" id="btnSearchPet" style="width:90px;height:30px;">Search</button>
      </div>
      <div class="wf-dgv-wrap">
        <table class="wf-dgv">
          <thead>
            <tr>
              <th>PetID</th>
              <th>PetName</th>
              <th>Species</th>
              <th>Breed</th>
              <th>Gender</th>
              <th>DateOfBirth</th>
              <th>ColorsAndMarkings</th>
              <th>OwnerName</th>
              <th>OwnerPhoneNumber</th>
            </tr>
          </thead>
          <tbody id="dgvPetsBody"></tbody>
        </table>
      </div>
    `;

    const draw = () => {
      const q = document.getElementById("txtSearchPet").value.trim().toLowerCase();
      const sp = document.getElementById("cmbSpecies").value;
      const rows = state.pets.filter(
        (p) =>
          (!sp || p.Species === sp) &&
          (!q ||
            String(p.PetID).includes(q) ||
            p.PetName.toLowerCase().includes(q) ||
            p.OwnerName.toLowerCase().includes(q) ||
            p.Breed.toLowerCase().includes(q))
      );
      const tbody = document.getElementById("dgvPetsBody");
      tbody.innerHTML = rows
        .map(
          (p) => `
          <tr data-pet-id="${p.PetID}" title="Double-click to view pet profile">
            <td>${p.PetID}</td>
            <td>${esc(p.PetName)}</td>
            <td>${esc(p.Species)}</td>
            <td>${esc(p.Breed)}</td>
            <td>${esc(p.Gender)}</td>
            <td>${esc(p.DateOfBirth)}</td>
            <td>${esc(p.ColorsAndMarkings)}</td>
            <td>${esc(p.OwnerName)}</td>
            <td>${esc(p.OwnerPhoneNumber)}</td>
          </tr>`
        )
        .join("");

      tbody.querySelectorAll("tr").forEach((tr) => {
        tr.addEventListener("dblclick", () => openPetInstanceModal(Number(tr.dataset.petId)));
      });
    };

    document.getElementById("btnSearchPet").addEventListener("click", draw);
    document.getElementById("txtSearchPet").addEventListener("input", draw);
    document.getElementById("cmbSpecies").addEventListener("change", draw);
    draw();
  }

  function renderVetAddPet(el) {
    const owners = state.users.filter((u) => u.UserRole === "Pet Owner");
    el.innerHTML = `
      <div class="wf-banner-70">
        <img src="assets/PetProfilePanelVet__pictureBox1.Image.png" alt="Pet Profile Banner" />
      </div>
      <form id="addPetForm" class="wf-petprofile-layout">
        <div class="wf-petprofile-left">
          <div class="wf-card-outer-title">Pet Profile Information</div>
          <div class="wf-card-inner" style="height:375px;">
            <div class="wf-field-grid">
              <div class="wf-field">
                <label for="ppOwnerId">Pet Owner ID:</label>
                <select class="wf-select" id="ppOwnerId" required>
                  <option value="">Select Owner...</option>
                  ${owners
                    .map((o) => `<option value="${o.UserID}">${o.UserID} - ${esc(o.FirstName + " " + o.LastName)}</option>`)
                    .join("")}
                </select>
              </div>
              <div class="wf-field">
                <label for="ppName">Pet Name:</label>
                <input class="wf-input" id="ppName" required />
              </div>
              <div class="wf-field">
                <label for="ppSpecies">Species:</label>
                <select class="wf-select" id="ppSpecies" required>
                  <option value="Dog">Dog</option>
                  <option value="Cat">Cat</option>
                </select>
              </div>
              <div class="wf-field">
                <label for="ppBreed">Breed:</label>
                <input class="wf-input" id="ppBreed" required />
              </div>
              <div class="wf-field">
                <label for="ppGender">Gender:</label>
                <select class="wf-select" id="ppGender" required>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
              <div class="wf-field">
                <label for="ppDob">Date Of Birth:</label>
                <input class="wf-input" type="date" id="ppDob" required />
              </div>
              <div class="wf-field span-2">
                <label for="ppColors">Colors / Markings:</label>
                <input class="wf-input" id="ppColors" required />
              </div>
              <div class="wf-field">
                <label for="ppOwnerName">Owner Name:</label>
                <input class="wf-input" id="ppOwnerName" required />
              </div>
              <div class="wf-field">
                <label for="ppOwnerPhone">Owner Contact Information:</label>
                <input class="wf-input" id="ppOwnerPhone" required />
              </div>
            </div>
          </div>
          <div style="display:flex;justify-content:flex-end;margin-top:12px;">
            <button type="submit" class="wf-btn-dark" style="width:100px;height:40px;">Save</button>
          </div>
        </div>

        <div class="wf-petprofile-right">
          <div class="wf-pet-photo-box">
            <img src="assets/PetProfilePanelVet__petpicture.Image.png" alt="Pet Picture" id="ppPreviewImg" />
          </div>
          <div style="margin-top:10px;text-align:center;">
            <label class="wf-btn-dark" style="width:100px;height:32px;font-size:12.5px;cursor:pointer;">
              Update
              <input type="file" id="ppPhotoInput" accept="image/*" style="display:none;" />
            </label>
          </div>
          <div class="wf-field" style="margin-top:14px;">
            <label for="ppNotes">Notes:</label>
            <textarea class="wf-textarea" id="ppNotes" style="height:175px;"></textarea>
          </div>
        </div>
      </form>
    `;

    document.getElementById("ppOwnerId").addEventListener("change", (e) => {
      const owner = owners.find((o) => o.UserID === Number(e.target.value));
      if (owner) document.getElementById("ppOwnerName").value = `${owner.FirstName} ${owner.LastName}`;
    });

    document.getElementById("ppPhotoInput").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        document.getElementById("ppPreviewImg").src = reader.result;
      };
      reader.readAsDataURL(file);
    });

    document.getElementById("addPetForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const pet = {
        PetID: nextId(state.pets, "PetID"),
        UserID: Number(document.getElementById("ppOwnerId").value),
        PetName: document.getElementById("ppName").value.trim(),
        Species: document.getElementById("ppSpecies").value,
        Breed: document.getElementById("ppBreed").value.trim(),
        Gender: document.getElementById("ppGender").value,
        DateOfBirth: document.getElementById("ppDob").value,
        ColorsAndMarkings: document.getElementById("ppColors").value.trim(),
        OwnerName: document.getElementById("ppOwnerName").value.trim(),
        OwnerPhoneNumber: document.getElementById("ppOwnerPhone").value.trim(),
        Notes: document.getElementById("ppNotes").value.trim()
      };
      state.pets.push(pet);
      saveState();
      showToast("Pet profile saved successfully!");
      navigateTo("vet-pets");
    });
  }

  function renderVetRecordsTable(el) {
    el.innerHTML = `
      <div class="wf-banner-150">
        <img src="assets/TablePetRecords__pictureBox1.Image.png" alt="Vaccination Records Overview" />
      </div>
      <div class="wf-table-toolbar">
        <label for="txtSearchRec">Filter and Search:</label>
        <input class="wf-input" id="txtSearchRec" style="width:390px;" placeholder="Search pet name, vaccine, or batch..." />
        <select class="wf-select" id="cmbRecFilter" style="width:121px;">
          <option value="">All Species</option>
          <option value="Dog">Dog</option>
          <option value="Cat">Cat</option>
        </select>
        <button type="button" class="wf-btn-dark" id="btnSearchRec" style="width:90px;height:30px;">Search</button>
      </div>
      <div class="wf-dgv-wrap">
        <table class="wf-dgv">
          <thead>
            <tr>
              <th>RecordID</th>
              <th>PetID</th>
              <th>PetName</th>
              <th>Species</th>
              <th>Breed</th>
              <th>VaccineName</th>
              <th>DateAdministered</th>
              <th>NextDueDate</th>
              <th>BatchNo</th>
              <th>AdministeredBy</th>
            </tr>
          </thead>
          <tbody id="dgvRecBody"></tbody>
        </table>
      </div>
    `;

    const draw = () => {
      const q = document.getElementById("txtSearchRec").value.trim().toLowerCase();
      const sp = document.getElementById("cmbRecFilter").value;
      const rows = state.records.filter(
        (r) =>
          (!sp || r.Species === sp) &&
          (!q ||
            r.PetName.toLowerCase().includes(q) ||
            r.VaccineName.toLowerCase().includes(q) ||
            r.BatchNo.toLowerCase().includes(q) ||
            r.AdministeredBy.toLowerCase().includes(q))
      );
      document.getElementById("dgvRecBody").innerHTML = rows
        .map(
          (r) => `
          <tr>
            <td>${r.RecordID}</td>
            <td>${r.PetID}</td>
            <td>${esc(r.PetName)}</td>
            <td>${esc(r.Species)}</td>
            <td>${esc(r.Breed)}</td>
            <td>${esc(r.VaccineName)}</td>
            <td>${esc(r.DateAdministered)}</td>
            <td>${esc(r.NextDueDate)}</td>
            <td>${esc(r.BatchNo)}</td>
            <td>${esc(r.AdministeredBy)}</td>
          </tr>`
        )
        .join("");
    };

    document.getElementById("btnSearchRec").addEventListener("click", draw);
    document.getElementById("txtSearchRec").addEventListener("input", draw);
    document.getElementById("cmbRecFilter").addEventListener("change", draw);
    draw();
  }

  function renderVetAddRecord(el) {
    const todayStr = new Date().toISOString().slice(0, 10);
    const nextYear = new Date();
    nextYear.setFullYear(nextYear.getFullYear() + 1);
    const nextYearStr = nextYear.toISOString().slice(0, 10);

    el.innerHTML = `
      <div class="wf-banner-70">
        <img src="assets/VaccineRecordsPanelVet__pictureBox2.Image.png" alt="Vaccination Record Banner" />
      </div>
      <form id="addRecForm" style="padding:12px 26px;display:flex;flex-direction:column;gap:12px;">
        <div class="wf-card-outer">
          <div class="wf-card-outer-title">Pet Information</div>
          <div class="wf-card-inner">
            <div class="wf-field-grid" style="grid-template-columns:repeat(3,1fr);">
              <div class="wf-field">
                <label for="vrPetId">Pet ID:</label>
                <select class="wf-select" id="vrPetId" required>
                  <option value="">Select Pet...</option>
                  ${state.pets.map((p) => `<option value="${p.PetID}">${p.PetID} - ${esc(p.PetName)}</option>`).join("")}
                </select>
              </div>
              <div class="wf-field">
                <label for="vrPetName">Pet Name:</label>
                <input class="wf-input" id="vrPetName" readonly />
              </div>
              <div class="wf-field">
                <label for="vrSpecies">Species:</label>
                <input class="wf-input" id="vrSpecies" readonly />
              </div>
              <div class="wf-field">
                <label for="vrBreed">Breed:</label>
                <input class="wf-input" id="vrBreed" readonly />
              </div>
              <div class="wf-field">
                <label for="vrGender">Gender:</label>
                <input class="wf-input" id="vrGender" readonly />
              </div>
            </div>
          </div>
        </div>

        <div class="wf-card-outer">
          <div class="wf-card-outer-title">Vaccination Details</div>
          <div class="wf-card-inner">
            <div class="wf-field-grid">
              <div class="wf-field">
                <label for="vrVaccine">Vaccine Name:</label>
                <select class="wf-select" id="vrVaccine" required>
                  ${VACCINES.map((v) => `<option value="${esc(v)}">${esc(v)}</option>`).join("")}
                </select>
              </div>
              <div class="wf-field">
                <label for="vrBatch">Batch/Lot No:</label>
                <input class="wf-input" id="vrBatch" placeholder="e.g. RB-2026-205" required />
              </div>
              <div class="wf-field">
                <label for="vrDateGiven">Date Administered:</label>
                <input class="wf-input" type="date" id="vrDateGiven" value="${todayStr}" required />
              </div>
              <div class="wf-field">
                <label for="vrNextDue">Next Due Date:</label>
                <input class="wf-input" type="date" id="vrNextDue" value="${nextYearStr}" required />
              </div>
              <div class="wf-field">
                <label for="vrAdminBy">Administered By:</label>
                <input class="wf-input" id="vrAdminBy" value="${esc(currentUser.FirstName + " " + currentUser.LastName)}" required />
              </div>
              <div class="wf-field">
                <label for="vrNotes">Notes:</label>
                <input class="wf-input" id="vrNotes" />
              </div>
            </div>
          </div>
          <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:12px;">
            <button type="reset" class="wf-btn-light" style="width:95px;height:36px;">Clear</button>
            <button type="submit" class="wf-btn-dark" style="width:120px;height:36px;">Add Record</button>
          </div>
        </div>
      </form>
    `;

    document.getElementById("vrPetId").addEventListener("change", (e) => {
      const pet = state.pets.find((p) => p.PetID === Number(e.target.value));
      document.getElementById("vrPetName").value = pet ? pet.PetName : "";
      document.getElementById("vrSpecies").value = pet ? pet.Species : "";
      document.getElementById("vrBreed").value = pet ? pet.Breed : "";
      document.getElementById("vrGender").value = pet ? pet.Gender : "";
    });

    document.getElementById("addRecForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const pet = state.pets.find((p) => p.PetID === Number(document.getElementById("vrPetId").value));
      if (!pet) return;
      state.records.unshift({
        RecordID: nextId(state.records, "RecordID"),
        PetID: pet.PetID,
        PetName: pet.PetName,
        Species: pet.Species,
        Breed: pet.Breed,
        Gender: pet.Gender,
        VaccineName: document.getElementById("vrVaccine").value,
        AdministeredBy: document.getElementById("vrAdminBy").value.trim(),
        DateAdministered: document.getElementById("vrDateGiven").value,
        NextDueDate: document.getElementById("vrNextDue").value,
        BatchNo: document.getElementById("vrBatch").value.trim(),
        Notes: document.getElementById("vrNotes").value.trim(),
        VetID: currentUser.VetID || 1
      });
      saveState();
      showToast("Vaccination record added!");
      navigateTo("vet-records");
    });
  }

  function renderVetReports(el) {
    const todayStr = new Date().toISOString().slice(0, 10);
    el.innerHTML = `
      <div class="wf-banner-70">
        <img src="assets/Pet_Reports__pictureBox1.Image.png" alt="Because every record matters." />
      </div>
      <div class="wf-reports-layout">
        <div class="wf-reports-filters">
          <div class="wf-card-outer-title">Filter Charts:</div>
          <div class="wf-field">
            <label for="repSpecies">Species:</label>
            <select class="wf-select" id="repSpecies">
              <option value="Dog">Dog</option>
              <option value="Cat">Cat</option>
            </select>
          </div>
          <div class="wf-field">
            <label for="repGender">Gender:</label>
            <select class="wf-select" id="repGender">
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>
          <div class="wf-field">
            <label for="repVaccine">Vaccine Name:</label>
            <select class="wf-select" id="repVaccine">
              ${VACCINES.map((v) => `<option value="${esc(v)}">${esc(v)}</option>`).join("")}
            </select>
          </div>
          <div class="wf-field">
            <label for="repDate">Date:</label>
            <input class="wf-input" type="date" id="repDate" value="${todayStr}" />
          </div>
          <button type="button" class="wf-btn-dark" id="btnViewCharts" style="height:36px;margin-top:8px;">View Charts</button>
        </div>

        <div class="wf-reports-charts">
          <div class="wf-card-outer-title">Charts Overview:</div>
          <div class="wf-chart-box">
            <div class="wf-chart-title">Number of Vaccinated Pets (by Date)</div>
            <canvas id="cartesianChart" width="490" height="175"></canvas>
          </div>
          <div class="wf-chart-box">
            <div class="wf-chart-title">Filtered Species / Gender / Vaccine Breakdown</div>
            <canvas id="pieChart" width="490" height="175"></canvas>
          </div>
        </div>
      </div>
    `;

    const draw = () => {
      const sp = document.getElementById("repSpecies").value;
      const gn = document.getElementById("repGender").value;
      const vac = document.getElementById("repVaccine").value;
      const dt = document.getElementById("repDate").value;

      // Cartesian Line Chart (matches LiveChartsCore SaddleBrown stroke)
      const c1 = document.getElementById("cartesianChart");
      const ctx1 = c1.getContext("2d");
      ctx1.clearRect(0, 0, c1.width, c1.height);

      const dateCounts = {};
      state.records.forEach((r) => {
        dateCounts[r.DateAdministered] = (dateCounts[r.DateAdministered] || 0) + 1;
      });
      if (!dateCounts[dt]) dateCounts[dt] = 0;
      const dates = Object.keys(dateCounts).sort().slice(-6);
      const vals = dates.map((d) => dateCounts[d]);
      const maxV = Math.max(...vals, 2);

      const pL = 42, pR = 20, pT = 16, pB = 30;
      const w = c1.width - pL - pR;
      const h = c1.height - pT - pB;

      ctx1.strokeStyle = "#E5E5E5";
      for (let i = 0; i <= maxV; i++) {
        const y = pT + h - (i / maxV) * h;
        ctx1.beginPath();
        ctx1.moveTo(pL, y);
        ctx1.lineTo(pL + w, y);
        ctx1.stroke();
        ctx1.fillStyle = "#595554";
        ctx1.font = "11px Segoe UI";
        ctx1.textAlign = "right";
        ctx1.fillText(String(i), pL - 6, y + 4);
      }

      ctx1.strokeStyle = "#8B4513"; // SaddleBrown (exact color in Pet Reports.cs!)
      ctx1.lineWidth = 2;
      ctx1.beginPath();
      dates.forEach((d, i) => {
        const x = pL + (dates.length === 1 ? w / 2 : (i / (dates.length - 1)) * w);
        const y = pT + h - (vals[i] / maxV) * h;
        if (i === 0) ctx1.moveTo(x, y);
        else ctx1.lineTo(x, y);
      });
      ctx1.stroke();

      dates.forEach((d, i) => {
        const x = pL + (dates.length === 1 ? w / 2 : (i / (dates.length - 1)) * w);
        const y = pT + h - (vals[i] / maxV) * h;
        ctx1.fillStyle = d === dt ? "#A8825F" : "#8B4513";
        ctx1.beginPath();
        ctx1.arc(x, y, 5, 0, Math.PI * 2);
        ctx1.fill();
        ctx1.fillStyle = "#595554";
        ctx1.font = "10px Segoe UI";
        ctx1.textAlign = "center";
        ctx1.fillText(d.slice(5), x, pT + h + 16);
      });

      // Pie Chart (matches Pet Reports.cs filtered count vs other records)
      const c2 = document.getElementById("pieChart");
      const ctx2 = c2.getContext("2d");
      ctx2.clearRect(0, 0, c2.width, c2.height);

      const matched = state.records.filter(
        (r) => r.Species === sp && r.Gender === gn && r.VaccineName === vac
      ).length;
      const others = Math.max(state.records.length - matched, 0);
      const total = matched + others || 1;

      const cx = 135, cy = 88, rad = 66;
      const a1 = (matched / total) * Math.PI * 2;

      ctx2.beginPath();
      ctx2.moveTo(cx, cy);
      ctx2.arc(cx, cy, rad, -Math.PI / 2, -Math.PI / 2 + a1);
      ctx2.closePath();
      ctx2.fillStyle = "#A8825F";
      ctx2.fill();

      ctx2.beginPath();
      ctx2.moveTo(cx, cy);
      ctx2.arc(cx, cy, rad, -Math.PI / 2 + a1, -Math.PI / 2 + Math.PI * 2);
      ctx2.closePath();
      ctx2.fillStyle = "#3F3B3A";
      ctx2.fill();

      ctx2.fillStyle = "#A8825F";
      ctx2.fillRect(245, 62, 12, 12);
      ctx2.fillStyle = "#595554";
      ctx2.font = "12px Segoe UI";
      ctx2.textAlign = "left";
      ctx2.fillText(`${sp} - ${gn} - ${vac}: ${matched}`, 264, 72);

      ctx2.fillStyle = "#3F3B3A";
      ctx2.fillRect(245, 92, 12, 12);
      ctx2.fillStyle = "#595554";
      ctx2.fillText(`Other Records: ${others}`, 264, 102);
    };

    document.getElementById("btnViewCharts").addEventListener("click", draw);
    draw();
  }

  function renderVetRegisterOwner(el) {
    el.innerHTML = `
      <div class="wf-reg-banner">
        <img src="assets/RegisterPetOwnerPanel__registerPOPanelBanner.Image.png" alt="Register Pet Owner" />
      </div>
      <form id="regOwnerForm" class="wf-reg-card">
        <div class="wf-card-outer-title">Account Details</div>
        <div class="wf-card-outer-sub">Please provide valid owner information.</div>
        <div class="wf-card-inner">
          <div class="wf-field-grid">
            <div class="wf-field">
              <label for="roFirst">First Name:</label>
              <input class="wf-input" id="roFirst" required />
            </div>
            <div class="wf-field">
              <label for="roLast">Last Name:</label>
              <input class="wf-input" id="roLast" required />
            </div>
            <div class="wf-field span-2">
              <label for="roEmail">Email Address:</label>
              <input class="wf-input" type="email" id="roEmail" required />
            </div>
            <div class="wf-field span-2">
              <label for="roPass">Password:</label>
              <input class="wf-input" type="password" id="roPass" value="owner123" required />
            </div>
          </div>
          <div style="text-align:center;margin-top:16px;">
            <button type="submit" class="wf-btn-dark" style="width:130px;height:40px;">Register</button>
          </div>
        </div>
      </form>
    `;

    document.getElementById("regOwnerForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("roEmail").value.trim().toLowerCase();
      if (state.users.some((u) => u.UserEmail.toLowerCase() === email)) {
        showToast("Email is already registered.");
        return;
      }
      state.users.push({
        UserID: nextId(state.users, "UserID"),
        FirstName: document.getElementById("roFirst").value.trim(),
        LastName: document.getElementById("roLast").value.trim(),
        UserEmail: email,
        UserPassword: document.getElementById("roPass").value.trim(),
        UserRole: "Pet Owner",
        VetID: null,
        SentPasswordRequest: false,
        SentAccountDeletion: false
      });
      saveState();
      showToast("Pet Owner registered successfully!");
      e.target.reset();
    });
  }

  /* ==================== ADMIN PANELS ==================== */
  function renderAdminClinicList(el) {
    el.innerHTML = `
      <div class="wf-banner-150">
        <img src="assets/RegisteredClinicPanel__pictureBox1.Image.png" alt="Registered Clinics" />
      </div>
      <div class="wf-table-toolbar">
        <label for="txtSearchClinic">Search Clinic:</label>
        <input class="wf-input" id="txtSearchClinic" style="flex:1;" placeholder="Search clinic name or city..." />
      </div>
      <div class="wf-dgv-wrap">
        <table class="wf-dgv">
          <thead>
            <tr>
              <th>ClinicID</th>
              <th>ClinicName</th>
              <th>Street</th>
              <th>City</th>
              <th>State</th>
              <th>ZipCode</th>
            </tr>
          </thead>
          <tbody id="dgvClinicBody"></tbody>
        </table>
      </div>
    `;
    const draw = () => {
      const q = document.getElementById("txtSearchClinic").value.trim().toLowerCase();
      const rows = state.clinics.filter(
        (c) => !q || c.ClinicName.toLowerCase().includes(q) || c.City.toLowerCase().includes(q)
      );
      document.getElementById("dgvClinicBody").innerHTML = rows
        .map(
          (c) => `
          <tr>
            <td>${c.ClinicID}</td>
            <td>${esc(c.ClinicName)}</td>
            <td>${esc(c.Street)}</td>
            <td>${esc(c.City)}</td>
            <td>${esc(c.State)}</td>
            <td>${esc(c.ZipCode)}</td>
          </tr>`
        )
        .join("");
    };
    document.getElementById("txtSearchClinic").addEventListener("input", draw);
    draw();
  }

  function renderAdminVetList(el) {
    const vetUsers = state.users.filter((u) => u.UserRole === "Veterinarian");
    el.innerHTML = `
      <div class="wf-banner-150">
        <img src="assets/RegisteredVetPanel__pictureBox1.Image.png" alt="Registered Veterinarians" />
      </div>
      <div class="wf-dgv-wrap" style="top:165px;height:405px;">
        <table class="wf-dgv">
          <thead>
            <tr>
              <th>VetID</th>
              <th>Name</th>
              <th>Email</th>
              <th>LicenseNumber</th>
              <th>Clinic</th>
            </tr>
          </thead>
          <tbody>
            ${vetUsers
              .map((u) => {
                const v = state.vets.find((x) => x.VetID === u.VetID);
                const c = v ? state.clinics.find((y) => y.ClinicID === v.ClinicID) : null;
                return `<tr>
                  <td>${u.VetID || u.UserID}</td>
                  <td>${esc(u.FirstName + " " + u.LastName)}</td>
                  <td>${esc(u.UserEmail)}</td>
                  <td>${esc(v ? v.LicenseNumber : "")}</td>
                  <td>${esc(c ? c.ClinicName : "")}</td>
                </tr>`;
              })
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderAdminRegisterClinic(el) {
    el.innerHTML = `
      <div class="wf-reg-banner">
        <img src="assets/AdminRegisterClinicUsCo__pictureBox1.Image.png" alt="Register Clinic" />
      </div>
      <form id="regClinicForm" class="wf-reg-card">
        <div class="wf-card-outer-title">Clinic Details</div>
        <div class="wf-card-inner">
          <div class="wf-field-grid">
            <div class="wf-field span-2">
              <label for="rcName">Clinic Name:</label>
              <input class="wf-input" id="rcName" required />
            </div>
            <div class="wf-field">
              <label for="rcStreet">Street:</label>
              <input class="wf-input" id="rcStreet" required />
            </div>
            <div class="wf-field">
              <label for="rcCity">City:</label>
              <input class="wf-input" id="rcCity" required />
            </div>
            <div class="wf-field">
              <label for="rcState">State:</label>
              <input class="wf-input" id="rcState" required />
            </div>
            <div class="wf-field">
              <label for="rcZip">Zip Code:</label>
              <input class="wf-input" id="rcZip" required />
            </div>
          </div>
          <div style="text-align:center;margin-top:16px;">
            <button type="submit" class="wf-btn-dark" style="width:130px;height:40px;">Register</button>
          </div>
        </div>
      </form>
    `;
    document.getElementById("regClinicForm").addEventListener("submit", (e) => {
      e.preventDefault();
      state.clinics.push({
        ClinicID: nextId(state.clinics, "ClinicID"),
        ClinicName: document.getElementById("rcName").value.trim(),
        Street: document.getElementById("rcStreet").value.trim(),
        City: document.getElementById("rcCity").value.trim(),
        State: document.getElementById("rcState").value.trim(),
        ZipCode: document.getElementById("rcZip").value.trim()
      });
      saveState();
      showToast("Clinic registered successfully!");
      navigateTo("admin-clinics");
    });
  }

  function renderAdminRegisterVet(el) {
    el.innerHTML = `
      <div class="wf-reg-banner">
        <img src="assets/AdminRegisterVetUsCo__pictureBox1.Image.png" alt="Register Veterinarian" />
      </div>
      <form id="regVetForm" class="wf-reg-card" style="width:470px;">
        <div class="wf-card-outer-title">Veterinarian Details</div>
        <div class="wf-card-inner">
          <div class="wf-field-grid">
            <div class="wf-field">
              <label for="rvFirst">First Name:</label>
              <input class="wf-input" id="rvFirst" required />
            </div>
            <div class="wf-field">
              <label for="rvLast">Last Name:</label>
              <input class="wf-input" id="rvLast" required />
            </div>
            <div class="wf-field">
              <label for="rvEmail">Email Address:</label>
              <input class="wf-input" type="email" id="rvEmail" required />
            </div>
            <div class="wf-field">
              <label for="rvLicense">License Number:</label>
              <input class="wf-input" id="rvLicense" required />
            </div>
            <div class="wf-field">
              <label for="rvClinic">Clinic:</label>
              <select class="wf-select" id="rvClinic" required>
                ${state.clinics.map((c) => `<option value="${c.ClinicID}">${esc(c.ClinicName)}</option>`).join("")}
              </select>
            </div>
            <div class="wf-field">
              <label for="rvPass">Password:</label>
              <input class="wf-input" type="password" id="rvPass" value="vet123" required />
            </div>
          </div>
          <div style="text-align:center;margin-top:14px;">
            <button type="submit" class="wf-btn-dark" style="width:130px;height:40px;">Register</button>
          </div>
        </div>
      </form>
    `;
    document.getElementById("regVetForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const vetId = nextId(state.vets, "VetID");
      state.vets.push({
        VetID: vetId,
        LicenseNumber: document.getElementById("rvLicense").value.trim(),
        ClinicID: Number(document.getElementById("rvClinic").value)
      });
      state.users.push({
        UserID: nextId(state.users, "UserID"),
        FirstName: document.getElementById("rvFirst").value.trim(),
        LastName: document.getElementById("rvLast").value.trim(),
        UserEmail: document.getElementById("rvEmail").value.trim().toLowerCase(),
        UserPassword: document.getElementById("rvPass").value.trim(),
        UserRole: "Veterinarian",
        VetID: vetId,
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
      <div class="wf-banner-150">
        <img src="assets/PasswordRequestsForm__pictureBox1.Image.png" alt="Password Requests" />
      </div>
      <div class="wf-dgv-wrap" style="top:165px;height:405px;">
        <table class="wf-dgv">
          <thead>
            <tr>
              <th>UserID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${
              reqs.length
                ? reqs
                    .map(
                      (u) => `<tr>
                        <td>${u.UserID}</td>
                        <td>${esc(u.FirstName + " " + u.LastName)}</td>
                        <td>${esc(u.UserEmail)}</td>
                        <td>${esc(u.UserRole)}</td>
                        <td>
                          <button class="wf-btn-dark" style="padding:4px 10px;font-size:12px;" data-reset-pw="${u.UserID}">Reset Password</button>
                          <button class="wf-btn-light" style="padding:3px 8px;font-size:12px;" data-dismiss-pw="${u.UserID}">Dismiss</button>
                        </td>
                      </tr>`
                    )
                    .join("")
                : `<tr><td colspan="5" style="text-align:center;padding:24px;color:#888;">No pending password reset requests.</td></tr>`
            }
          </tbody>
        </table>
      </div>
    `;
    el.querySelectorAll("[data-reset-pw]").forEach((b) =>
      b.addEventListener("click", () => {
        const u = state.users.find((x) => x.UserID === Number(b.dataset.resetPw));
        if (u) {
          u.UserPassword = "password123";
          u.SentPasswordRequest = false;
          saveState();
          showToast(`Password for ${u.UserEmail} reset to default.`);
          renderAdminPasswordRequests(el);
        }
      })
    );
    el.querySelectorAll("[data-dismiss-pw]").forEach((b) =>
      b.addEventListener("click", () => {
        const u = state.users.find((x) => x.UserID === Number(b.dataset.dismissPw));
        if (u) {
          u.SentPasswordRequest = false;
          saveState();
          showToast("Password request dismissed.");
          renderAdminPasswordRequests(el);
        }
      })
    );
  }

  function renderAdminDeletionRequests(el) {
    const reqs = state.users.filter((u) => u.SentAccountDeletion);
    el.innerHTML = `
      <div class="wf-banner-150">
        <img src="assets/DeletionRequestsForm__pictureBox1.Image.png" alt="Deletion Requests" />
      </div>
      <div class="wf-dgv-wrap" style="top:165px;height:405px;">
        <table class="wf-dgv">
          <thead>
            <tr>
              <th>UserID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${
              reqs.length
                ? reqs
                    .map(
                      (u) => `<tr>
                        <td>${u.UserID}</td>
                        <td>${esc(u.FirstName + " " + u.LastName)}</td>
                        <td>${esc(u.UserEmail)}</td>
                        <td>${esc(u.UserRole)}</td>
                        <td>
                          <button class="wf-btn-dark" style="padding:4px 10px;font-size:12px;" data-del-acc="${u.UserID}">Delete Account</button>
                          <button class="wf-btn-light" style="padding:3px 8px;font-size:12px;" data-rej-del="${u.UserID}">Reject</button>
                        </td>
                      </tr>`
                    )
                    .join("")
                : `<tr><td colspan="5" style="text-align:center;padding:24px;color:#888;">No pending deletion requests.</td></tr>`
            }
          </tbody>
        </table>
      </div>
    `;
    el.querySelectorAll("[data-del-acc]").forEach((b) =>
      b.addEventListener("click", () => {
        const id = Number(b.dataset.delAcc);
        state.users = state.users.filter((u) => u.UserID !== id);
        state.pets = state.pets.filter((p) => p.UserID !== id);
        saveState();
        showToast("Account deleted.");
        renderAdminDeletionRequests(el);
      })
    );
    el.querySelectorAll("[data-rej-del]").forEach((b) =>
      b.addEventListener("click", () => {
        const u = state.users.find((x) => x.UserID === Number(b.dataset.rejDel));
        if (u) {
          u.SentAccountDeletion = false;
          saveState();
          showToast("Deletion request rejected.");
          renderAdminDeletionRequests(el);
        }
      })
    );
  }

  /* ==================== PET OWNER PANEL (1:1 ORIGINAL) ==================== */
  function renderOwnerPetsTable(el) {
    const myPets = state.pets.filter((p) => p.UserID === currentUser.UserID);
    el.innerHTML = `
      <div class="wf-banner-150">
        <img src="assets/PetOwner_PetProfile__pictureBox1.Image.png" alt="Pet Profiles" />
      </div>
      <div style="position:absolute;left:24px;top:168px;font-size:13.3px;color:rgb(89,85,84);">
        Double-click any pet to view more information:
      </div>
      <div class="wf-dgv-wrap" style="top:195px;height:350px;">
        <table class="wf-dgv">
          <thead>
            <tr>
              <th>PetID</th>
              <th>PetName</th>
              <th>Species</th>
              <th>Breed</th>
              <th>Gender</th>
              <th>DateOfBirth</th>
              <th>ColorsAndMarkings</th>
            </tr>
          </thead>
          <tbody id="dgvOwnerPets">
            ${
              myPets.length
                ? myPets
                    .map(
                      (p) => `
                      <tr data-pet-id="${p.PetID}">
                        <td>${p.PetID}</td>
                        <td>${esc(p.PetName)}</td>
                        <td>${esc(p.Species)}</td>
                        <td>${esc(p.Breed)}</td>
                        <td>${esc(p.Gender)}</td>
                        <td>${esc(p.DateOfBirth)}</td>
                        <td>${esc(p.ColorsAndMarkings)}</td>
                      </tr>`
                    )
                    .join("")
                : `<tr><td colspan="7" style="text-align:center;padding:24px;color:#888;">No registered pets found.</td></tr>`
            }
          </tbody>
        </table>
      </div>
    `;
    el.querySelectorAll("#dgvOwnerPets tr[data-pet-id]").forEach((tr) => {
      tr.addEventListener("dblclick", () => openPetInstanceModal(Number(tr.dataset.petId)));
      tr.addEventListener("click", () => {
        el.querySelectorAll("#dgvOwnerPets tr").forEach((r) => r.classList.remove("selected"));
        tr.classList.add("selected");
      });
    });
  }

  function openPetInstanceModal(petId) {
    const pet = state.pets.find((p) => p.PetID === petId);
    if (!pet) return;
    const recs = state.records.filter((r) => r.PetID === petId);
    openModal(
      `Pet Profile — ${pet.PetName}`,
      `
      <div style="display:flex;gap:16px;margin-bottom:14px;">
        <img src="assets/PetOwner_PetProfileInstance__petpicture.Image.png" alt="Pet" style="width:120px;height:120px;object-fit:cover;border:1px solid #DDD;" />
        <div class="wf-field-grid" style="flex:1;gap:6px 12px;">
          <div><span class="wf-label" style="font-size:11.5px;">Pet Name:</span><strong>${esc(pet.PetName)}</strong></div>
          <div><span class="wf-label" style="font-size:11.5px;">Species / Breed:</span><strong>${esc(pet.Species)} (${esc(pet.Breed)})</strong></div>
          <div><span class="wf-label" style="font-size:11.5px;">Gender:</span><strong>${esc(pet.Gender)}</strong></div>
          <div><span class="wf-label" style="font-size:11.5px;">Date of Birth:</span><strong>${esc(pet.DateOfBirth)}</strong></div>
          <div><span class="wf-label" style="font-size:11.5px;">Colors / Markings:</span><strong>${esc(pet.ColorsAndMarkings)}</strong></div>
          <div><span class="wf-label" style="font-size:11.5px;">Owner Contact:</span><strong>${esc(pet.OwnerPhoneNumber)}</strong></div>
        </div>
      </div>
      <div style="font-weight:700;font-size:13px;margin-bottom:6px;color:rgb(89,85,84);">Vaccination Records:</div>
      <div style="border:1px solid #BDBDBD;max-height:220px;overflow:auto;">
        <table class="wf-dgv">
          <thead>
            <tr>
              <th>Vaccine</th>
              <th>Date Administered</th>
              <th>Next Due Date</th>
              <th>Batch No</th>
              <th>Administered By</th>
            </tr>
          </thead>
          <tbody>
            ${
              recs.length
                ? recs
                    .map(
                      (r) => `<tr>
                        <td>${esc(r.VaccineName)}</td>
                        <td>${esc(r.DateAdministered)}</td>
                        <td>${esc(r.NextDueDate)}</td>
                        <td>${esc(r.BatchNo)}</td>
                        <td>${esc(r.AdministeredBy)}</td>
                      </tr>`
                    )
                    .join("")
                : `<tr><td colspan="5" style="text-align:center;padding:14px;color:#888;">No vaccination records yet.</td></tr>`
            }
          </tbody>
        </table>
      </div>
      `
    );
  }

  /* ==================== ABOUT US (1:1 ORIGINAL) ==================== */
  function renderAboutUs(el) {
    el.innerHTML = `
      <div class="wf-about-banner">
        <img src="assets/PetOwner_AboutUs__pictureBox3.Image.png" alt="About Us" />
      </div>
      <p class="wf-about-desc">
        The Pet Vaccination Tracker System is a simple yet practical tool designed to help both pet owners and vets
        keep track of pet vaccination records. It aims to make it easier to store and manage important vaccination
        info so pets can stay healthy and avoid preventable diseases.
      </p>
      <div class="wf-about-row mission">
        <div class="wf-about-icon">
          <img src="assets/PetOwner_AboutUs__pictureBox2.Image.png" alt="Mission" />
        </div>
        <div>
          <h3>Mission</h3>
          <p>To help pet owners and veterinarians track pet vaccinations easily by providing a simple, reliable, and user-friendly system that promotes responsible pet care.</p>
        </div>
      </div>
      <div class="wf-about-row vision">
        <div class="wf-about-icon">
          <img src="assets/PetOwner_AboutUs__pictureBox1.Image.png" alt="Vision" />
        </div>
        <div>
          <h3>Vision</h3>
          <p>To build a healthier and safer world for pets through technology that supports timely and complete vaccination.</p>
        </div>
      </div>
    `;
  }

  /* ==================== DIALOGS: INBOX, SETTINGS, RESET PASSWORD ==================== */
  function openInboxModal() {
    if (!currentUser) return;
    const inbox = state.emails.filter((e) => e.UserID === currentUser.UserID && !e.IsDeleted);
    const recipients = state.users.filter((u) => u.UserID !== currentUser.UserID && u.UserRole !== "Admin");

    openModal(
      "InboxForm",
      `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <span class="wf-label">Messages (${inbox.length})</span>
        <button type="button" class="wf-btn-dark" id="btnShowCompose" style="padding:5px 12px;font-size:12px;">Compose Email</button>
      </div>
      <form id="composeForm" class="wf-card-outer hidden" style="margin-bottom:12px;">
        <div class="wf-field-grid">
          <div class="wf-field span-2">
            <label for="emTo">To:</label>
            <select class="wf-select" id="emTo" required>
              ${recipients.map((u) => `<option value="${u.UserID}">${esc(u.FirstName + " " + u.LastName)} (${u.UserRole})</option>`).join("")}
            </select>
          </div>
          <div class="wf-field span-2">
            <label for="emTitle">Subject:</label>
            <input class="wf-input" id="emTitle" required />
          </div>
          <div class="wf-field span-2">
            <label for="emBody">Message:</label>
            <textarea class="wf-textarea" id="emBody" style="height:75px;" required></textarea>
          </div>
        </div>
        <div style="text-align:right;margin-top:10px;">
          <button type="submit" class="wf-btn-dark" style="padding:6px 14px;font-size:12px;">Send</button>
        </div>
      </form>
      <div style="border:1px solid #BDBDBD;max-height:260px;overflow:auto;">
        <table class="wf-dgv">
          <thead>
            <tr>
              <th>From</th>
              <th>Title</th>
              <th>Date Sent</th>
            </tr>
          </thead>
          <tbody>
            ${
              inbox.length
                ? inbox
                    .map(
                      (m) => `<tr>
                        <td>${esc(m.FromUser)}</td>
                        <td><strong>${esc(m.Title)}</strong><div style="font-size:11.5px;color:#666;white-space:normal;">${esc(m.Body)}</div></td>
                        <td>${esc(m.DateAndTimeEmailSent)}</td>
                      </tr>`
                    )
                    .join("")
                : `<tr><td colspan="3" style="text-align:center;padding:16px;color:#888;">No messages in inbox.</td></tr>`
            }
          </tbody>
        </table>
      </div>
      `
    );

    inbox.forEach((m) => (m.IsRead = true));
    saveState();
    updateInboxBadge();

    document.getElementById("btnShowCompose").addEventListener("click", () => {
      document.getElementById("composeForm").classList.toggle("hidden");
    });
    document.getElementById("composeForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const now = new Date();
      state.emails.unshift({
        EmailID: nextId(state.emails, "EmailID"),
        Title: document.getElementById("emTitle").value.trim(),
        Body: document.getElementById("emBody").value.trim(),
        FromUser: `${currentUser.FirstName} ${currentUser.LastName}`,
        WrittenByUserID: currentUser.UserID,
        UserID: Number(document.getElementById("emTo").value),
        DateAndTimeEmailSent: now.toISOString().slice(0, 10) + " " + now.toTimeString().slice(0, 5),
        IsRead: false,
        IsDeleted: false
      });
      saveState();
      showToast("Email sent!");
      closeModal();
    });
  }

  function openSettingsModal() {
    if (!currentUser) return;
    openModal(
      currentUser.UserRole === "Admin" ? "AdminSettingsForm" : "UserSettings",
      `
      <form id="settingsForm" class="wf-card-outer">
        <div class="wf-field-grid">
          <div class="wf-field">
            <label for="stFirst">First Name:</label>
            <input class="wf-input" id="stFirst" value="${esc(currentUser.FirstName)}" required />
          </div>
          <div class="wf-field">
            <label for="stLast">Last Name:</label>
            <input class="wf-input" id="stLast" value="${esc(currentUser.LastName)}" />
          </div>
          <div class="wf-field span-2">
            <label for="stPass">New Password (optional):</label>
            <input class="wf-input" type="password" id="stPass" />
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;">
          ${
            currentUser.UserRole !== "Admin"
              ? `<button type="button" class="wf-btn-light" id="btnReqDel">Request Account Deletion</button>`
              : `<span></span>`
          }
          <button type="submit" class="wf-btn-dark" style="padding:7px 16px;">Save</button>
        </div>
      </form>
      `
    );

    document.getElementById("settingsForm").addEventListener("submit", (e) => {
      e.preventDefault();
      currentUser.FirstName = document.getElementById("stFirst").value.trim();
      currentUser.LastName = document.getElementById("stLast").value.trim();
      const pw = document.getElementById("stPass").value.trim();
      if (pw) currentUser.UserPassword = pw;
      saveState();
      showToast("Settings updated.");
      closeModal();
      loginAsUser(currentUser);
    });

    const delBtn = document.getElementById("btnReqDel");
    if (delBtn) {
      delBtn.addEventListener("click", () => {
        currentUser.SentAccountDeletion = true;
        saveState();
        showToast("Account deletion request submitted to Admin.");
        closeModal();
      });
    }
  }

  function openResetPasswordModal() {
    openModal(
      "AuthRequestPasswordChange",
      `
      <form id="resetPwForm" class="wf-card-outer">
        <div class="wf-field" style="margin-bottom:12px;">
          <label for="rpEmail">Enter your registered email address:</label>
          <input class="wf-input" type="email" id="rpEmail" required />
        </div>
        <div style="text-align:right;">
          <button type="submit" class="wf-btn-dark" style="padding:7px 16px;">Send Request</button>
        </div>
      </form>
      `
    );
    document.getElementById("resetPwForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("rpEmail").value.trim().toLowerCase();
      const u = state.users.find((x) => x.UserEmail.toLowerCase() === email);
      if (!u) {
        showToast("Email not found.");
        return;
      }
      u.SentPasswordRequest = true;
      saveState();
      showToast("Password reset request sent to Admin.");
      closeModal();
    });
  }

  /* ==================== INIT & EVENTS ==================== */
  function quickSwitchRole(role) {
    if (role === "login") {
      showAuthView();
      return;
    }
    const roleName = role === "vet" ? "Veterinarian" : role === "admin" ? "Admin" : "Pet Owner";
    const user = state.users.find((u) => u.UserRole === roleName);
    if (user) {
      document.getElementById("loginEmail").value = user.UserEmail;
      document.getElementById("loginPassword").value = user.UserPassword;
      loginAsUser(user);
    }
  }

  function init() {
    document.getElementById("loginForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value.trim().toLowerCase();
      const pass = document.getElementById("loginPassword").value.trim();
      const user = state.users.find(
        (u) => u.UserEmail.toLowerCase() === email && u.UserPassword === pass
      );
      if (user) {
        document.getElementById("loginError").classList.add("hidden");
        showToast(`Welcome ${user.FirstName} ${user.LastName}! You are logged in as ${user.UserRole}.`);
        loginAsUser(user);
      } else {
        document.getElementById("loginError").classList.remove("hidden");
      }
    });

    document.getElementById("toggleLoginPass").addEventListener("click", () => {
      const inp = document.getElementById("loginPassword");
      inp.type = inp.type === "password" ? "text" : "password";
    });

    document.getElementById("btnAuthExit").addEventListener("click", () => {
      showToast("Use the Demo Switcher above to preview any portal.");
    });

    document.getElementById("btnOpenResetPass").addEventListener("click", openResetPasswordModal);

    document.querySelectorAll("[data-quick-role]").forEach((btn) => {
      btn.addEventListener("click", () => quickSwitchRole(btn.dataset.quickRole));
    });

    document.getElementById("btnResetDemo").addEventListener("click", () => {
      state = createSeedState();
      saveState();
      showToast("Sample data reset.");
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

    document.getElementById("btnTopInbox").addEventListener("click", openInboxModal);
    document.getElementById("btnTopSettings").addEventListener("click", openSettingsModal);
    document.getElementById("btnTopExit").addEventListener("click", showAuthView);
    document.getElementById("btnSidebarLogout").addEventListener("click", showAuthView);

    document.getElementById("modalClose").addEventListener("click", closeModal);
    document.getElementById("modalBackdrop").addEventListener("click", (e) => {
      if (e.target === e.currentTarget) closeModal();
    });

    showAuthView();
  }

  init();
})();
