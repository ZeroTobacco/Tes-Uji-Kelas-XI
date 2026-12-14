// Tautan Google Form untuk tiap mata pelajaran.
const formLinks = {
  pancasila: "https://docs.google.com/forms/d/e/1FAIpQLSdoE9_NqD-hUf_jJouhvi8iEkyo-0pj93mSE9MiPUuWQPBNIQ/viewform",
  sosiologi: "https://docs.google.com/forms/d/e/1FAIpQLSfT0CiFjSx5K1xhdQmeiH0Z3zT02MMcfwRsABCt7F7eG606Fg/viewform",
  english: "https://docs.google.com/forms/d/e/1FAIpQLSff5t6glfPv01NNw8E1Bz-hwuooMkJI2L-FENBxoCBi2LXOKA/viewform",
};

for (const [subject, url] of Object.entries(formLinks)) {
  const link = document.querySelector(`[data-form="${subject}"]`);
  if (!link || !url) continue;

  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.removeAttribute("aria-disabled");
  link.querySelector(".link-label").textContent = "Mulai kerjakan soal";
}

