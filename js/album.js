async function loadAlbum() {
  const root = "photos/";
  const response = await fetch("photos/index.json", { cache: "no-store" });
  if (!response.ok) throw new Error("Nu pot citi photos/index.json");
  const years = await response.json();

  const slides = [];
  for (const year of years) {
    const files = year.files || [];
    for (let i = 0; i < files.length; i += 3) {
      slides.push({
        year: Number(year.year),
        part: Math.floor(i / 3) + 1,
        parts: Math.ceil(files.length / 3),
        photos: files.slice(i, i + 3).map(name => `${root}${year.year}/${name}`)
      });
    }
  }
  return slides;
}
