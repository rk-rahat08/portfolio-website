const SUPABASE_URL = "https://nschrrnmbmgpiiockcvp.supabase.co";
const SUPABASE_KEY = "sb_publishable_a3DSKOL8cwyV4EiRZ12r0A_h5gSuMIK";

async function loadProjects() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/projects`, {
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
    },
  });

  const data = await res.json();

  const container = document.getElementById("projects");
  container.innerHTML = "";

  data.forEach((project) => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <h3>${project.title}</h3>
      <p>${project.description}</p>
    `;
    container.appendChild(div);
  });
}

loadProjects();
