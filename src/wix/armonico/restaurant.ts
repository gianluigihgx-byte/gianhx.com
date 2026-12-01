export const landingPath = "/p/armonico-restobar";
export const menuPath = `${landingPath}/menu`;

const mapsPlace = "https://www.google.com/maps/place/Arm%C3%B3nico+Restobar/@13.6882173,-89.1483228,17z/";
const mapsId = "1s0x8f63374a50076a2f:0x211ff28c1d9fa0e1!8m2!3d13.6882173!4d-89.1483228";

export const restaurant = {
  name: "Armónico Restobar",
  whatsapp: "https://wa.me/50376757833",
  phoneDisplay: "+503 7675 7833",
  map: "https://www.google.com/maps/place/?q=place_id:ChIJL2oHUEo3Y48R4aCfHYzyHyE",
  writeReview: "https://search.google.com/local/writereview?placeid=ChIJL2oHUEo3Y48R4aCfHYzyHyE",
  reviews: `${mapsPlace}data=!4m8!3m7!${mapsId}!9m1!1b1!16s%2Fg%2F11yfplbk2m`,
  instagram: "https://www.instagram.com/armonico_sv?fqnt=Y2x6cXQ5aGlzbHJp",
  facebook: "https://www.facebook.com/share/1Fyugr4wiG/",
  address: "Pasaje 44, polígono 39, #12, Soyapango",
  hours: [
    ["Lunes", "Cerrado"],
    ["Martes", "4:30 p. m. a medianoche"],
    ["Miércoles a viernes", "4:00 p. m. a medianoche"],
    ["Sábado", "3:30 p. m. a medianoche"],
    ["Domingo", "3:30 a 11:00 p. m."],
  ],
  highlights: [
    { name: "Carlos U.", summary: "Destacó el sabor de los tacos de res, la variedad del menú y la atención." },
    { name: "Romeo Rodriguez", summary: "Valoró la buena atención, la comida y lo bien aprovechado que está el espacio." },
    { name: "Yohalmo Lemus", summary: "Recomendó Armónico por su buen ambiente y la atención." },
  ],
};
