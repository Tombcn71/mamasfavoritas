export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

type Dictionary = {
  meta: { title: string; description: string };
  nav: { how: string; categories: string; why: string; cta: string; switchTo: string; switchLabel: string };
  hero: {
    badge: string;
    title: string;
    highlight: string;
    text: string;
    primary: string;
    secondary: string;
    note: string;
    card: {
      handwritten: string;
      title: string;
      category: string;
      by: string;
      ingredients: string[];
      step: string;
    };
  };
  how: { eyebrow: string; title: string; steps: { title: string; text: string }[] };
  categories: { eyebrow: string; title: string; text: string; items: { name: string; emoji: string }[] };
  why: { eyebrow: string; title: string; paragraphs: string[]; quote: string };
  app: {
    loginTitle: string; loginText: string; password: string; enter: string; wrong: string; logout: string;
    title: string; addTitle: string; addText: string; camera: string; nextPage: string; pick: string; readSave: string; working: string;
    uploadingPage: string; reading: string; done: string; empty: string; delete: string; error: string; upload: string;
    incomplete: string; incompleteHint: string; addPage: string; addedOk: string; addedNew: string;
    shopping: string; addToList: string; shoppingEmpty: string; clearDone: string; fromRecipe: string;
    drafts: string; draftsHint: string; publish: string; publishAll: string; unpublish: string; draft: string; publishedLabel: string;
    share: string; shareMsg: string; whatsapp: string; copy: string; copied: string; shareHint: string; familyTitle: string; familyEmpty: string;
    back: string; ingredients: string; steps: string; notes: string; original: string;
    categories: Record<string, string>;
  };
  cta: { title: string; text: string; button: string; soon: string };
  footer: { tagline: string; rights: string };
};

const es: Dictionary = {
  meta: {
    title: "Madres Recetas · Guarda para siempre las recetas de tu familia",
    description:
      "Escanea las recetas escritas a mano de tu madre o abuela y conviértelas en hermosas recetas digitales, para compartir con toda la familia y conservarlas para siempre.",
  },
  nav: {
    how: "Cómo funciona",
    categories: "Categorías",
    why: "Por qué",
    cta: "Quiero empezar",
    switchTo: "/en",
    switchLabel: "English",
  },
  hero: {
    badge: "Muy pronto",
    title: "Las recetas de mamá,",
    highlight: "para siempre.",
    text: "Escanea sus recetas escritas a mano y conviértelas en hermosas recetas digitales. Ordénalas por postres, platos principales, fiestas… y compártelas con toda la familia antes de que sea tarde.",
    primary: "Quiero guardar las nuestras",
    secondary: "Ver cómo funciona",
    note: "Gratis para empezar. Sin tarjeta.",
    card: {
      handwritten: "Receta de la abuela",
      title: "Flan de la casa",
      category: "Postres",
      by: "de Mamá",
      ingredients: ["1 litro de leche", "6 huevos", "200 g de azúcar", "Vainilla y mucho cariño"],
      step: "Caramelizar el azúcar y dejar enfriar el molde antes de verter la mezcla.",
    },
  },
  how: {
    eyebrow: "Cómo funciona",
    title: "Tres pasos para que nada se pierda",
    steps: [
      {
        title: "Escanea",
        text: "Haz una foto a la receta escrita a mano: una libreta, una hoja suelta, una tarjeta manchada de aceite. Todo vale.",
      },
      {
        title: "Nosotros la ordenamos",
        text: "Leemos su letra y la convertimos en una receta clara: ingredientes, pasos y notas. Tú revisas y conservas el original.",
      },
      {
        title: "Compártela",
        text: "Invita a tus hermanos, primos e hijos. Todos tienen acceso al mismo recetario familiar, para siempre.",
      },
    ],
  },
  categories: {
    eyebrow: "Tu recetario",
    title: "Cada receta, en su lugar",
    text: "Encuentra el plato justo cuando lo necesitas, sobre todo en esas fechas en las que todos echan de menos su sazón.",
    items: [
      { name: "Postres", emoji: "🍮" },
      { name: "Platos principales", emoji: "🍲" },
      { name: "Fiestas y Navidad", emoji: "🎄" },
      { name: "Sopas y cremas", emoji: "🥣" },
      { name: "Panes y masas", emoji: "🥖" },
      { name: "Dulces de siempre", emoji: "🍪" },
    ],
  },
  why: {
    eyebrow: "Por qué existe",
    title: "Para que nunca tengas que preguntarte: «¿cómo lo hacía ella?»",
    paragraphs: [
      "Muchas madres cocinan de memoria. No hay medidas, solo manos, ojo y años de práctica. Cuando ya no están, esas recetas se van con ellas.",
      "Esta aplicación nació de esa tristeza. De desear haber escrito aquellas recetas mientras todavía había tiempo. Hoy puedes hacerlo: escanea, guarda y comparte.",
    ],
    quote: "Una receta no es solo comida. Es la voz de quien te quiso, escrita en una página.",
  },
  app: {
    loginTitle: "Bienvenida",
    loginText: "Escribe la contraseña para ver y guardar tus recetas.",
    password: "Contraseña",
    enter: "Entrar",
    wrong: "Contraseña incorrecta",
    logout: "Salir",
    title: "Nuestro recetario",
    addTitle: "Añadir recetas",
    addText: "Haz una foto de cada página de tu recetario, en orden. Cuando termines, pulsa «Leer y guardar» y lo ordenamos en recetas.",
    camera: "Hacer una foto",
    nextPage: "Hacer otra foto",
    pick: "Elegir de la galería",
    readSave: "Leer y guardar",
    working: "Trabajando…",
    uploadingPage: "Subiendo foto",
    reading: "Leyendo páginas",
    done: "Recetas guardadas",
    empty: "Aún no hay recetas. Elige las primeras fotos.",
    delete: "Borrar",
    error: "No se pudo completar. Inténtalo de nuevo.",
    upload: "Sube una receta",
    incomplete: "Falta una página",
    incompleteHint: "Esta receta parece seguir en otra página. Haz una foto de la página siguiente.",
    addPage: "Añadir página a esta receta",
    addedOk: "Página añadida a la receta",
    addedNew: "Esa foto no continuaba esta receta; se guardó como receta nueva",
    shopping: "Lista de la compra",
    addToList: "Añadir a la lista de la compra",
    shoppingEmpty: "La lista está vacía. Abre una receta y añade sus ingredientes.",
    clearDone: "Quitar lo comprado",
    fromRecipe: "para",
    drafts: "Por publicar",
    draftsHint: "Revisa tus recetas y pulsa «Publicar» para que la familia las vea.",
    publish: "Publicar",
    publishAll: "Publicar todas",
    unpublish: "Quitar de la familia",
    draft: "Borrador",
    publishedLabel: "Publicada",
    share: "Compartir con la familia",
    shareMsg: "Mira nuestro recetario de familia:",
    whatsapp: "Enviar por WhatsApp",
    copy: "Copiar enlace",
    copied: "¡Enlace copiado!",
    shareHint: "Quien tenga este enlace puede ver las recetas publicadas.",
    familyTitle: "El recetario de la familia",
    familyEmpty: "Todavía no hay recetas publicadas.",
    back: "Volver",
    ingredients: "Ingredientes",
    steps: "Preparación",
    notes: "Notas",
    original: "Fotos originales",
    categories: {
      entrantes: "Entrantes y tapas",
      ensaladas: "Ensaladas",
      sopas: "Sopas y cremas",
      pastas: "Pastas",
      arroces: "Arroces",
      carnes: "Carnes",
      pescados: "Pescados y mariscos",
      verduras: "Verduras y legumbres",
      principal: "Platos principales",
      postre: "Postres",
      dulces: "Galletas y dulces",
      panes: "Panes y masas",
      navidad: "Navidad",
      cumpleanos: "Cumpleaños",
      fiestas: "Fiestas y celebraciones",
      desayunos: "Desayunos y meriendas",
      bebidas: "Bebidas",
      salsas: "Salsas y aderezos",
      conservas: "Conservas y mermeladas",
      otros: "Otros",
    },
  },
  cta: {
    title: "Empieza mientras aún estás a tiempo",
    text: "Estamos terminando la aplicación. Muy pronto podrás guardar las recetas de tu madre, tu abuela o quien más quieras.",
    button: "Avisadme cuando esté lista",
    soon: "Próximamente",
  },
  footer: {
    tagline: "Hecho con amor, en memoria de mamá.",
    rights: "Madres Recetas",
  },
};

const en: Dictionary = {
  meta: {
    title: "Madres Recetas · Keep your family's recipes forever",
    description:
      "Scan your mother's or grandmother's handwritten recipes and turn them into beautiful digital recipes, to share with the whole family and keep forever.",
  },
  nav: {
    how: "How it works",
    categories: "Categories",
    why: "Why",
    cta: "Get started",
    switchTo: "/es",
    switchLabel: "Español",
  },
  hero: {
    badge: "Coming soon",
    title: "Mom's recipes,",
    highlight: "forever.",
    text: "Scan her handwritten recipes and turn them into beautiful digital ones. Organize them by dessert, main course, holidays… and share them with the whole family before it's too late.",
    primary: "I want to save ours",
    secondary: "See how it works",
    note: "Free to start. No card needed.",
    card: {
      handwritten: "Grandma's recipe",
      title: "Homemade flan",
      category: "Desserts",
      by: "by Mom",
      ingredients: ["1 liter of milk", "6 eggs", "200 g sugar", "Vanilla and lots of love"],
      step: "Caramelize the sugar and let the mold cool before pouring in the mixture.",
    },
  },
  how: {
    eyebrow: "How it works",
    title: "Three steps so nothing gets lost",
    steps: [
      {
        title: "Scan",
        text: "Snap a photo of the handwritten recipe: a notebook, a loose sheet, a card stained with oil. Anything goes.",
      },
      {
        title: "We organize it",
        text: "We read her handwriting and turn it into a clear recipe: ingredients, steps and notes. You review it and keep the original.",
      },
      {
        title: "Share it",
        text: "Invite your siblings, cousins and children. Everyone gets the same family cookbook, forever.",
      },
    ],
  },
  categories: {
    eyebrow: "Your cookbook",
    title: "Every recipe in its place",
    text: "Find the right dish right when you need it, especially at those moments when everyone misses her cooking.",
    items: [
      { name: "Desserts", emoji: "🍮" },
      { name: "Main courses", emoji: "🍲" },
      { name: "Holidays & Christmas", emoji: "🎄" },
      { name: "Soups & stews", emoji: "🥣" },
      { name: "Breads & dough", emoji: "🥖" },
      { name: "Classic sweets", emoji: "🍪" },
    ],
  },
  why: {
    eyebrow: "Why it exists",
    title: "So you never have to wonder: “how did she make that?”",
    paragraphs: [
      "Many mothers cook from memory. No measurements, just hands, instinct and years of practice. When they're gone, those recipes go with them.",
      "This app was born from that sadness. From wishing we had written those recipes down while there was still time. Now you can: scan, save and share.",
    ],
    quote: "A recipe isn't just food. It's the voice of someone who loved you, written on a page.",
  },
  app: {
    loginTitle: "Welcome",
    loginText: "Enter the password to see and save your recipes.",
    password: "Password",
    enter: "Enter",
    wrong: "Wrong password",
    logout: "Log out",
    title: "Our cookbook",
    addTitle: "Add recipes",
    addText: "Take a photo of every page of the recipe book, in order. When you're done, tap “Read and save” and we sort it into recipes.",
    camera: "Take a photo",
    nextPage: "Take another photo",
    pick: "Choose from gallery",
    readSave: "Read and save",
    working: "Working…",
    uploadingPage: "Uploading photo",
    reading: "Reading pages",
    done: "Recipes saved",
    empty: "No recipes yet. Choose the first photos.",
    delete: "Delete",
    error: "Could not finish. Please try again.",
    upload: "Upload a recipe",
    incomplete: "Missing a page",
    incompleteHint: "This recipe seems to continue on another page. Take a photo of the next page.",
    addPage: "Add a page to this recipe",
    addedOk: "Page added to the recipe",
    addedNew: "That photo did not continue this recipe; it was saved as a new recipe",
    shopping: "Shopping list",
    addToList: "Add to shopping list",
    shoppingEmpty: "The list is empty. Open a recipe and add its ingredients.",
    clearDone: "Remove bought items",
    fromRecipe: "for",
    drafts: "To publish",
    draftsHint: "Check your recipes and tap “Publish” so the family can see them.",
    publish: "Publish",
    publishAll: "Publish all",
    unpublish: "Remove from family",
    draft: "Draft",
    publishedLabel: "Published",
    share: "Share with the family",
    shareMsg: "Have a look at our family cookbook:",
    whatsapp: "Send via WhatsApp",
    copy: "Copy link",
    copied: "Link copied!",
    shareHint: "Anyone with this link can see the published recipes.",
    familyTitle: "The family cookbook",
    familyEmpty: "No recipes published yet.",
    back: "Back",
    ingredients: "Ingredients",
    steps: "Method",
    notes: "Notes",
    original: "Original photos",
    categories: {
      entrantes: "Starters & tapas",
      ensaladas: "Salads",
      sopas: "Soups & stews",
      pastas: "Pasta",
      arroces: "Rice dishes",
      carnes: "Meat",
      pescados: "Fish & seafood",
      verduras: "Vegetables & legumes",
      principal: "Main courses",
      postre: "Desserts",
      dulces: "Cookies & sweets",
      panes: "Breads & dough",
      navidad: "Christmas",
      cumpleanos: "Birthdays",
      fiestas: "Parties & celebrations",
      desayunos: "Breakfast & snacks",
      bebidas: "Drinks",
      salsas: "Sauces & dressings",
      conservas: "Preserves & jams",
      otros: "Other",
    },
  },
  cta: {
    title: "Start while there's still time",
    text: "We're finishing the app. Very soon you'll be able to save the recipes of your mother, your grandmother or anyone you love.",
    button: "Let me know when it's ready",
    soon: "Coming soon",
  },
  footer: {
    tagline: "Made with love, in memory of Mom.",
    rights: "Madres Recetas",
  },
};

const dictionaries: Record<Locale, Dictionary> = { es, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
