const ITEMS_PER_PAGE = 10;
const NUMBER_BUTTONS = 5;

function addClickEvents() {
  for (let child of document.getElementById("filters").children) {
    if (child.nodeName === "UL") {
      for (let li of child.children) {
        li.addEventListener("click", (e) => {
          // extend click to the white space on rightside
          if (e.target.nodeName !== "INPUT") {
            li.children[0].children[0].checked =
              !li.children[0].children[0].checked;
          }
          // prevent double click event
          if (e.target.nodeName === "LABEL") {
            e.preventDefault();
          }
          let id = li.children[0].children[0].checked ? child.id : "";
          update(1, child.id);
        });
      }
    }
  }
}

function clearFilters() {
  for (let child of document.getElementById("filters").children) {
    if (child.nodeName === "UL") {
      for (let li of child.children) {
        li.children[0].children[0].checked = false;
      }
    }
  }
  update();
}

function searchFilters(unhide = true) {
  let search = strip(
    document.getElementById("filterSearch").value.toLowerCase(),
  );
  let filterUnhidden = false;
  for (let li of document.getElementById("sectionList").children) {
    if (li.children[0].children[0].checked) {
      li.hidden = false;
      filterUnhidden = true;
      continue;
    }
    if (li.hidden && !unhide) {
      continue;
    }
    li.hidden = !strip(li.children[0].textContent)
      .toLowerCase()
      .includes(search);
    if (!li.hidden) {
      filterUnhidden = true;
    }
  }
  document.getElementById("noSectionsFound").hidden = filterUnhidden;
}

function strip(text) {
  return text
    .trim()
    .replace("- ", "")
    .replace("-", " ")
    .replace(/[^a-zA-Z0-9 ]/g, "");
}

function getFirstAuthorName(item) {
  if (item.author.length === 0) {
    return "";
  }
  let name = item.author[0].split(" ");
  name = name[name.length - 1];
  return name.toLowerCase();
}

function createItem(item) {
  let li = document.createElement("li");
  li.className = "item";

  let img = document.createElement("img");
  img.className = "itemImg";
  img.alt = "no image found";
  img.src = "./noImg.png";
  li.appendChild(img);

  let info = document.createElement("div");
  info.className = "itemText";

  let title = document.createElement("h2");
  title.className = "itemTitle";
  title.textContent = item.title;
  info.appendChild(title);

  let author = document.createElement("span");
  author.className = "itemAuthor";
  if (item.author[0] === "") {
    author.textContent = "by nan";
  } else {
    author.textContent = "by " + item.author.join(", ");
  }
  info.appendChild(author);

  let info2 = document.createElement("div");
  info2.classList.add("center", "itemDetails");

  let temp;

  let price = document.createElement("span");
  temp = document.createElement("span");
  price.className = "itemPrice";
  temp.textContent = "$" + item.cost.toFixed(2);
  price.appendChild(temp);
  info2.appendChild(price);

  let stock = document.createElement("span");
  temp = document.createElement("span");
  stock.className = "itemStock";
  temp.textContent = item.stock + " in stock";
  stock.appendChild(temp);
  info2.appendChild(stock);

  let location = document.createElement("span");
  temp = document.createElement("span");
  location.className = "itemLocation";
  temp.innerHTML = "&#128205; " + item.location;
  location.appendChild(temp);
  info2.appendChild(location);

  let type = document.createElement("span");
  temp = document.createElement("span");
  type.className = "itemType";
  temp.textContent = item.type;
  temp.className = "type" + item.type;
  type.appendChild(temp);
  info2.appendChild(type);

  info.appendChild(info2);
  li.appendChild(info);
  return li;
}

function createPageButton(value, page, isCurrent = false) {
  let button = document.createElement("input");
  button.className = "pageButton";
  button.type = "button";
  button.value = value;
  if (isCurrent) {
    button.classList.add("emphasize");
  }
  button.addEventListener("click", () => {
    update(page);
  });
  return button;
}

function getItems() {
  return [{"title": "1984", "author": ["George Orwell"], "section": ["Classics"], "type": "Book", "cost": 6.6, "stock": 1, "location": "Riverside South"}, {"title": "1984", "author": ["George Orwell"], "section": ["Classics"], "type": "Book", "cost": 9.32, "stock": 1, "location": "Stittsville"}, {"title": "Percy Jackson and the Olympians - The Lightning Thief", "author": ["Rick Riordan"], "section": ["Children", "Fantasy"], "type": "Book", "cost": 4.04, "stock": 3, "location": "Riverside South"}, {"title": "Percy Jackson and the Olympians - The Lightning Thief", "author": ["Rick Riordan"], "section": ["Children", "Fantasy"], "type": "Book", "cost": 9.51, "stock": 1, "location": "Stittsville"}, {"title": "The Martian", "author": ["Andy Weir"], "section": ["Science Fiction"], "type": "Book", "cost": 4.19, "stock": 3, "location": "Riverside South"}, {"title": "The Martian", "author": ["Andy Weir"], "section": ["Science Fiction"], "type": "Book", "cost": 7.27, "stock": 1, "location": "Stittsville"}, {"title": "The Three-Body Problem", "author": ["Liu Cixin"], "section": ["Science Fiction"], "type": "Book", "cost": 3.27, "stock": 3, "location": "Stittsville"}, {"title": "Star Wars - A New Hope", "author": ["George Lucas"], "section": [""], "type": "DVD", "cost": 7.05, "stock": 3, "location": "Stittsville"}, {"title": "The Hobbit", "author": ["J.R.R. Tolkien"], "section": ["Fantasy"], "type": "Book", "cost": 6.15, "stock": 1, "location": "Stittsville"}, {"title": "Life of Pi", "author": [""], "section": [""], "type": "Blu-ray", "cost": 9.84, "stock": 2, "location": "Riverside South"}, {"title": "Life of Pi", "author": [""], "section": [""], "type": "Blu-ray", "cost": 3.72, "stock": 1, "location": "Stittsville"}, {"title": "How To Train Your Dragon", "author": [""], "section": [""], "type": "DVD", "cost": 9.2, "stock": 3, "location": "Riverside South"}, {"title": "How To Train Your Dragon", "author": [""], "section": [""], "type": "DVD", "cost": 4.67, "stock": 1, "location": "Stittsville"}, {"title": "Spider-Man: Homecoming", "author": [""], "section": [""], "type": "Blu-ray", "cost": 5.74, "stock": 3, "location": "Riverside South"}, {"title": "Spider-Man: Homecoming", "author": [""], "section": [""], "type": "Blu-ray", "cost": 6.22, "stock": 3, "location": "Stittsville"}, {"title": "The Fast and the Furious", "author": [""], "section": [""], "type": "DVD", "cost": 6.47, "stock": 1, "location": "Riverside South"}, {"title": "Casino Royale", "author": [""], "section": [""], "type": "DVD", "cost": 6.7, "stock": 3, "location": "Riverside South"}, {"title": "Casino Royale", "author": [""], "section": [""], "type": "DVD", "cost": 5.48, "stock": 1, "location": "Stittsville"}, {"title": "The Hitchhiker's Guide to the Galaxy", "author": ["Douglas Adams"], "section": ["Science Fiction"], "type": "Book", "cost": 6.69, "stock": 3, "location": "Riverside South"}, {"title": "The Hitchhiker's Guide to the Galaxy", "author": ["Douglas Adams"], "section": ["Science Fiction"], "type": "Book", "cost": 9.72, "stock": 2, "location": "Stittsville"}, {"title": "Watership Down", "author": ["Richard Adams"], "section": ["Fantasy", "Classics"], "type": "Book", "cost": 8.08, "stock": 1, "location": "Riverside South"}, {"title": "Watership Down", "author": ["Richard Adams"], "section": ["Fantasy", "Classics"], "type": "Book", "cost": 6.85, "stock": 3, "location": "Stittsville"}, {"title": "Little Women", "author": ["Louisa May Alcott"], "section": ["Classics"], "type": "Book", "cost": 7.54, "stock": 2, "location": "Riverside South"}, {"title": "Little Women", "author": ["Louisa May Alcott"], "section": ["Classics"], "type": "Book", "cost": 5.06, "stock": 3, "location": "Stittsville"}, {"title": "Price and Prejudice", "author": ["Jane Austen"], "section": ["Classics", "Historical Fiction", "Romance"], "type": "Book", "cost": 5.13, "stock": 3, "location": "Riverside South"}, {"title": "Price and Prejudice", "author": ["Jane Austen"], "section": ["Classics", "Historical Fiction", "Romance"], "type": "Book", "cost": 8.23, "stock": 3, "location": "Stittsville"}, {"title": "Wings of Fire - The Brightest Night", "author": ["Tui T. Sutherland"], "section": ["Children", "Fantasy"], "type": "Book", "cost": 7.39, "stock": 1, "location": "Riverside South"}, {"title": "Wings of Fire - The Brightest Night", "author": ["Tui T. Sutherland"], "section": ["Children", "Fantasy"], "type": "Book", "cost": 6.71, "stock": 1, "location": "Stittsville"}, {"title": "Diary of a Wimpy Kid: Cabin Fever", "author": ["Jeff Kinney"], "section": ["Children"], "type": "Book", "cost": 3.01, "stock": 2, "location": "Riverside South"}, {"title": "Diary of a Wimpy Kid: Cabin Fever", "author": ["Jeff Kinney"], "section": ["Children"], "type": "Book", "cost": 7.56, "stock": 3, "location": "Stittsville"}, {"title": "The Great Gatsby", "author": ["F. Scott Fitzgerald"], "section": ["Classics"], "type": "Book", "cost": 8.8, "stock": 3, "location": "Riverside South"}, {"title": "To Kill a Mockingbird", "author": ["Harper Lee"], "section": ["Classics"], "type": "Book", "cost": 7.19, "stock": 1, "location": "Riverside South"}, {"title": "The Catcher in the Rye", "author": ["J.D. Salinger"], "section": ["Classics"], "type": "Book", "cost": 7.72, "stock": 1, "location": "Riverside South"}, {"title": "The Catcher in the Rye", "author": ["J.D. Salinger"], "section": ["Classics"], "type": "Book", "cost": 3.65, "stock": 2, "location": "Stittsville"}, {"title": "The Lord of the Rings", "author": ["J.R.R. Tolkien"], "section": ["Fantasy"], "type": "Book", "cost": 4.73, "stock": 2, "location": "Riverside South"}, {"title": "The Lord of the Rings", "author": ["J.R.R. Tolkien"], "section": ["Fantasy"], "type": "Book", "cost": 8.44, "stock": 3, "location": "Stittsville"}, {"title": "Catching Fire", "author": ["Suzanne Collins"], "section": [""], "type": "Book", "cost": 3.47, "stock": 2, "location": "Riverside South"}, {"title": "The Book Thief", "author": ["Markus Zusak"], "section": ["Historical Fiction"], "type": "Book", "cost": 3.27, "stock": 3, "location": "Riverside South"}, {"title": "Harry Potter and the Chamber of Secrets", "author": ["J.K. Rowling"], "section": [""], "type": "DVD", "cost": 9.27, "stock": 1, "location": "Riverside South"}, {"title": "Harry Potter and the Chamber of Secrets", "author": ["J.K. Rowling"], "section": [""], "type": "DVD", "cost": 7.85, "stock": 3, "location": "Stittsville"}, {"title": "Harry Potter and the Chamber of Secrets", "author": ["J.K. Rowling"], "section": [""], "type": "Book", "cost": 8.27, "stock": 1, "location": "Riverside South"}, {"title": "Harry Potter and the Deathly Hallows", "author": ["J.K. Rowling"], "section": [""], "type": "Book", "cost": 7.07, "stock": 3, "location": "Riverside South"}, {"title": "Harry Potter and the Deathly Hallows", "author": ["J.K. Rowling"], "section": [""], "type": "Book", "cost": 8.48, "stock": 2, "location": "Stittsville"}, {"title": "The Matrix", "author": [""], "section": [""], "type": "DVD", "cost": 8.77, "stock": 3, "location": "Riverside South"}, {"title": "Player Piano", "author": ["Kurt Vonnegut"], "section": ["Science Fiction"], "type": "Book", "cost": 4.9, "stock": 2, "location": "Riverside South"}, {"title": "Inception", "author": [""], "section": [""], "type": "DVD", "cost": 7.24, "stock": 1, "location": "Riverside South"}, {"title": "Inception", "author": [""], "section": [""], "type": "DVD", "cost": 6.39, "stock": 1, "location": "Stittsville"}, {"title": "The Heroes of Olympus - The Son of Neptune", "author": ["Rick Riordan"], "section": ["Children", "Fantasy"], "type": "Book", "cost": 8.67, "stock": 1, "location": "Riverside South"}, {"title": "The Heroes of Olympus - The Son of Neptune", "author": ["Rick Riordan"], "section": ["Children", "Fantasy"], "type": "Book", "cost": 4.37, "stock": 1, "location": "Stittsville"}, {"title": "The Heroes of Olympus - The Blood of Olympus", "author": ["Rick Riordan"], "section": ["Children", "Fantasy"], "type": "Book", "cost": 3.5, "stock": 2, "location": "Stittsville"}, {"title": "Harry Potter and the Deathly Hallows, part 1", "author": ["J.K. Rowling"], "section": [""], "type": "DVD", "cost": 9.57, "stock": 2, "location": "Riverside South"}];
}

function update(pageNum = 1, checkboxSectionId = "") {
  let items = getItems();

  let params = new URLSearchParams(document.location.search);
  if (params.get("q") !== null) {
    document.querySelectorAll(".search").forEach((input) => {
      input.value = params.get("q");
    });
  }

  let filters = { location: [], type: [], section: [] };
  for (let li of document.getElementById("locationList").children) {
    if (li.children[0].children[0].checked) {
      filters.location.push(li.children[0].textContent.trim());
    }
  }
  for (let li of document.getElementById("typeList").children) {
    if (li.children[0].children[0].checked) {
      filters.type.push(li.children[0].textContent.trim());
    }
  }
  for (let li of document.getElementById("sectionList").children) {
    if (li.children[0].children[0].checked) {
      filters.section.push(li.children[0].textContent.trim());
    }
  }
  let numFilters =
    filters.location.length + filters.type.length + filters.section.length;
  document.getElementById("filtersApplied").textContent =
    numFilters + " filter" + (numFilters !== 1 ? "s" : "") + " applied";

  let filtered = [];
  for (let item of items) {
    if (
      filters.location.length !== 0 &&
      !filters.location.includes(item.location)
    ) {
      continue;
    }
    if (filters.type.length !== 0 && !filters.type.includes(item.type)) {
      continue;
    }
    if (filters.section.length !== 0) {
      let exit = true;
      for (let section of filters.section) {
        if (item.section.includes(section)) {
          exit = false;
          break;
        }
      }
      if (exit) {
        continue;
      }
    }
    if (params.get("q") !== null) {
      let found = false;
      for (let word of strip(params.get("q")).split(" ")) {
        let regex = RegExp(word, "i");
        found = regex.test(strip(item.title));
        if (found) {
          break;
        }
        for (let author of item.author) {
          if (regex.test(strip(author))) {
            found = true;
            break;
          }
        }
        if (found) {
          break;
        }
      }
      if (!found) {
        continue;
      }
    }
    filtered.push(item);
  }

  document.getElementById("numberFound").textContent =
    filtered.length + " result" + (filtered.length !== 1 ? "s" : "") + " found";

  filtered = filtered.sort((a, b) => {
    let comp1, comp2, sign;
    switch (document.getElementById("sortDropdown").value) {
      case "titleZA":
        comp1 = a.title;
        comp2 = b.title;
        sign = -1;
        break;
      case "authorAZ":
        comp1 = getFirstAuthorName(a);
        comp2 = getFirstAuthorName(b);
        sign = 1;
        break;
      case "authorZA":
        comp1 = getFirstAuthorName(a);
        comp2 = getFirstAuthorName(b);
        sign = -1;
        break;
      case "priceLH":
        comp1 = a.cost;
        comp2 = b.cost;
        sign = 1;
        break;
      case "priceHL":
        comp1 = a.cost;
        comp2 = b.cost;
        sign = -1;
        break;
      case "titleAZ":
      default:
        comp1 = a.title;
        comp2 = b.title;
        sign = 1;
    }
    if (typeof comp1 === "string") {
      return strip(comp1).localeCompare(strip(comp2)) * sign;
    } else {
      return (comp1 - comp2) * sign;
    }
  });

  let counts = {};
  for (let child of document.getElementById("filters").children) {
    if (child.nodeName === "UL") {
      for (let li of child.children) {
        counts[li.children[0].textContent.trim()] = 0;
      }
    }
  }

  let resultsList = document.getElementById("resultsList");
  resultsList.innerHTML = "";
  for ([index, item] of filtered.entries()) {
    counts[item.location]++;
    counts[item.type]++;
    for (section of item.section) {
      counts[section]++;
    }

    if (
      (pageNum - 1) * ITEMS_PER_PAGE <= index &&
      index < pageNum * ITEMS_PER_PAGE
    ) {
      resultsList.appendChild(createItem(item));
    }
  }

  document.getElementById("noResultsFound").hidden = filtered.length != 0;
  let feedback = [];
  if (params.get("q") !== null) {
    feedback.push('a query of "' + params.get("q").trim() + '"');
  }
  if (filters.location.length != 0) {
    feedback.push("a location of " + filters.location.join(" or "));
  }
  if (filters.type.length != 0) {
    feedback.push("an item type of " + filters.type.join(" or "));
  }
  if (filters.section.length != 0) {
    feedback.push("a section of " + filters.section.join(" or "));
  }
  document.getElementById("noResultsFeedback").textContent =
    "No items were found matching\n" +
    feedback.join(" and\n") +
    "\n\nTry changing your search query or removing some filters";

  for (let child of document.getElementById("filters").children) {
    if (
      child.nodeName === "UL" &&
      (checkboxSectionId !== child.id || numFilters === 0)
    ) {
      for (let li of child.children) {
        li.children[1].textContent = counts[li.children[0].textContent.trim()];
        if (child.id === "sectionList") {
          li.hidden = counts[li.children[0].textContent.trim()] === 0;
        }
      }
    }
  }
  searchFilters(false);

  let pageList = document.getElementById("pageList");
  let pageCount = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  pageList.innerHTML = "";
  if (filtered.length == 0) {
    return;
  }
  pageList.appendChild(createPageButton("<<", 1));
  pageList.appendChild(createPageButton("<", Math.max(pageNum - 1, 1)));
  if (pageCount <= NUMBER_BUTTONS) {
    for (let i = 1; i <= pageCount; i++) {
      pageList.appendChild(createPageButton(i, i, i == pageNum));
    }
  } else {
    let startIndex = Math.max(1, pageNum - Math.floor(NUMBER_BUTTONS / 2));
    if (startIndex + NUMBER_BUTTONS > pageCount) {
      startIndex = pageCount - NUMBER_BUTTONS + 1;
    }
    for (let i = 0; i < NUMBER_BUTTONS; i++) {
      pageList.appendChild(
        createPageButton(
          startIndex + i,
          startIndex + i,
          startIndex + i == pageNum,
        ),
      );
    }
  }
  pageList.appendChild(createPageButton(">", Math.min(pageNum + 1, pageCount)));
  pageList.appendChild(createPageButton(">>", pageCount));
}

function init() {
  let items = getItems();

  let sections = new Set();
  for (let item of items) {
    for (let section of item.section) {
      sections.add(section);
    }
  }
  let sectionList = document.getElementById("sectionList");
  sectionList.innerHTML = "";
  for (let section of Array.from(sections).sort()) {
    if (section === "") {
      continue;
    }
    let li = document.createElement("li");
    li.innerHTML =
      '<label><input type="checkbox">' +
      section +
      '</label><span class="filterCount"></span>';
    sectionList.appendChild(li);
  }

  document
    .getElementById("clearFilters")
    .addEventListener("click", clearFilters);
  document.getElementById("topButton").addEventListener("click", () => {
    window.scrollTo(0, 0);
  });
  document.getElementById("sortDropdown").addEventListener("change", () => {
    update();
  });

  document
    .getElementById("filterSearch")
    .addEventListener("change", searchFilters);
  document.getElementById("filterSearch").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      searchFilters();
    }
  });
  document.getElementById("filterImg").addEventListener("click", searchFilters);

  addClickEvents();
  update();
}
