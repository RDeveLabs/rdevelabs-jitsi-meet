const joinBtn = document.getElementById("joinBtn");
const landing = document.getElementById("landing");
const meetingContainer = document.getElementById("meetingContainer");
const roomInput = document.getElementById("roomInput");
const nameInput = document.getElementById("nameInput");

let api = null;

joinBtn.addEventListener("click", () => {
  const roomName = roomInput.value.trim();
  const displayName = nameInput.value.trim();

  if (!roomName) {
    alert("Isi nama room dulu");
    return;
  }

  // Sembunyikan landing, tampilkan area meeting
  landing.style.display = "none";
  meetingContainer.style.display = "block";

  const domain = "meet.rdevelabs.biz.id";
  const options = {
    roomName: roomName,
    width: "100%",
    height: "100%",
    parentNode: meetingContainer,
    userInfo: {
      displayName: displayName || "Guest",
    },
    configOverwrite: {
      prejoinPageEnabled: false,
    },
    interfaceConfigOverwrite: {
      DEFAULT_LOGO_URL: "",
      SHOW_WATERMARK_FOR_GUESTS: false,
      SHOW_BRAND_WATERMARK: false,
      SHOW_JITSI_WATERMARK: false,
      JITSI_WATERMARK_LINK: "",
    },
  };

  api = new JitsiMeetExternalAPI(domain, options);

  // Event pas user leave meeting
  api.addEventListener("videoConferenceLeft", () => {
    meetingContainer.style.display = "none";
    landing.style.display = "flex";
    api.dispose();
    api = null;
  });
});
