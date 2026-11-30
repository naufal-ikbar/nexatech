export async function logoutUser() {
  try {
    const response = await fetch("api/logout.php", {
      method: "POST"
    });

    const result = await response.json();

    alert(result.message);
    showPage("home");

  } catch (error) {
    alert("Gagal logout");
    console.error(error);
  }
}