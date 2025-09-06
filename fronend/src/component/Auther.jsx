import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

const authors = [
  {
    name: "J. K. Rowling",
    img: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcS3bDP-AbnH7l2pjO-SwJkEFQu9dxDE6V8wyJ_5x_lfkVpTMA80",
    books: [
      {
        title: "Harry Potter and the Sorcerer’s Stone",
        cover: "https://m.media-amazon.com/images/I/51UoqRAxwEL._SY291_BO1,204,203,200_.jpg",
      },
      {
        title: "Harry Potter and the Chamber of Secrets",
        cover: "https://m.media-amazon.com/images/I/818umIdoruL._AC_UY218_.jpg",
      },
      {
        title: "Harry Potter and the Prisoner of Azkaban ",
        cover: "https://m.media-amazon.com/images/I/81NQA1BDlnL._AC_UY218_.jpg",
      },
      {
        title: "Harry Potter and the Order of the Phoenix",
        cover: "https://m.media-amazon.com/images/I/81Budsu1XBL._AC_UY218_.jpg",
      },
      {
        title: "Harry Potter and the Half-Blood Prince",
        cover: "https://m.media-amazon.com/images/I/81DN1723hUL._AC_UY218_.jpg",
      },
      {
        title: "Harry Potter and the Deathly Hallows",
        cover: "https://m.media-amazon.com/images/I/611oZ50GFaL._AC_UY218_.jpg",
      },
      {
        title: "Harry Potter and the Goblet of Fire ",
        cover: "https://m.media-amazon.com/images/I/71O5SpmNH7L._AC_UY218_.jpg",
      },
      {
        title: "The Tales of Beedle the Bard",
        cover: "https://m.media-amazon.com/images/I/91C-X5FWFML._AC_UY218_.jpg",
      },
       {
        title: "THE ICKABOG",
        cover: "https://m.media-amazon.com/images/I/81YR4Re5ayL._SY342_.jpg",
      },
      {
        title: "The Christmas Pig",
        cover: "https://m.media-amazon.com/images/I/818ULi-qk1L._SY425_.jpg",
      },
      {
        title: "Fantastic Beasts and Where to Find Them",
        cover: "https://m.media-amazon.com/images/I/91Vaku0QCPL._AC_UY218_.jpg",
      },
      {
        title: "Quidditch Through the Ages",
        cover: "https://m.media-amazon.com/images/I/81w7pP9j1XL._AC_UY218_.jpg",
      },
    ],
  },
  {
    name: "Stephen King",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFNn6FcqJgnTCBDjX9vK_qRnle-dHO1Jp7uEEqISfNOm8bbjoW",
    books: [
      {
        title: "It",
        cover: "https://m.media-amazon.com/images/I/91QQu3SGAWL._AC_UY218_.jpg",
      },
      {
        title: "The Shining",
        cover: "https://m.media-amazon.com/images/I/41+eK8zBwQL._SY445_SX342_.jpg",
      },
       {
        title: "Misery",
        cover: "https://m.media-amazon.com/images/I/81DLzi1g+yL._AC_UY218_.jpg",
      },
      {
        title: "Hachette 11.22.63",
        cover: "https://m.media-amazon.com/images/I/81yiiiiGhXL._SY425_.jpg",
      },
      {
        title: "The Bachman Books",
        cover: "https://m.media-amazon.com/images/I/81aT7ZpaZuL._SY425_.jpg",
      },
      {
        title: "On Writing",
        cover: "https://m.media-amazon.com/images/I/713LqUWFWrL._SY425_.jpg",
      },
       {
        title: "Pet Sematary",
        cover: "https://m.media-amazon.com/images/I/815cT8CLaKL._SY425_.jpg",
      },
      {
        title: "The Outsider",
        cover: "https://m.media-amazon.com/images/I/91b5+gtdg+L._SY425_.jpg",
      },
    ],
  },
  {
    name: "Agatha Christie",
    img: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSMkXpILgHZR7LKuGSGnY3zJgLntR4Dk38utUSj3k_k5Nap7U_b",
    books: [
      {
        title: "And Then There Were None",
        cover: "https://m.media-amazon.com/images/I/71RGiu1YwDL._SY425_.jpg",
      },
      {
        title: "The Murder of Roger Ackroyd (Poirot)",
        cover: "https://m.media-amazon.com/images/I/71mwGyZEITL._SY425_.jpg",
      },
      {
        title: "The Seven Dials Mystery",
        cover: "https://m.media-amazon.com/images/I/713JnbcDFVL._SY425_.jpg",
      },
      {
        title: "Murder on the Orient Express (Poirot)",
        cover: "https://m.media-amazon.com/images/I/61S4V6tYq6L._SY425_.jpg",
      },
       {
        title: "Black Coffee",
        cover: "https://m.media-amazon.com/images/I/71ynXPx70BL._SY425_.jpg",
      },
      {
        title: "The ABC Murders",
        cover: "https://m.media-amazon.com/images/I/71ScnjyRQEL._SY425_.jpg",
      },
      {
        title: "The Official Agatha Christie Puzzle Book",
        cover: "https://m.media-amazon.com/images/I/81qGMVgmnYL._SY425_.jpg",
      },
      {
        title: "The Unexpected Guest",
        cover: "https://m.media-amazon.com/images/I/7124uVYA+jL._SY425_.jpg",
      },
    ],
  },
    {
    name: "Margaret Atwood",
    img: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTFKxyupeOq87qCom0DMFubgSlxLfCqlxmtGtZ2iXjXe2Ep-Bmp",
    books: [
      {
        title: "Handmaid's Tale",
        cover: "https://m.media-amazon.com/images/I/61SpcaD4poL._SY425_.jpg",
      },
      {
        title: "The Penelopiad ",
        cover: "https://m.media-amazon.com/images/I/81iXjWaTuLL._SY425_.jpg",
      },
       {
        title: "The Testaments",
        cover: "https://m.media-amazon.com/images/I/71wLwi0OucL._SY425_.jpg",
      },
      {
        title: "Murder on the Orient Express (Poirot)",
        cover: "https://m.media-amazon.com/images/I/61S4V6tYq6L._SY425_.jpg",
      },
       {
        title: "Black Coffee",
        cover: "https://m.media-amazon.com/images/I/71ynXPx70BL._SY425_.jpg",
      },
      {
        title: "The ABC Murders",
        cover: "https://m.media-amazon.com/images/I/71ScnjyRQEL._SY425_.jpg",
      },
      {
        title: "The Official Agatha Christie Puzzle Book",
        cover: "https://m.media-amazon.com/images/I/81qGMVgmnYL._SY425_.jpg",
      },
      {
        title: "The Unexpected Guest",
        cover: "https://m.media-amazon.com/images/I/7124uVYA+jL._SY425_.jpg",
      },
    ],
  },
    {
    name: "Nora Roberts",
    img: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTyPYwmgxQj5zLV24gIHIDx5okKeeAW-aGJsZOXdAETJjXbLLCz",
    books: [
      {
        title: "SONG OF THE WEST",
        cover: "https://m.media-amazon.com/images/I/81G3SL4xc8L._SY425_.jpg",
      },
      {
        title: "THE SEARCH FOR LOVE",
        cover: "https://m.media-amazon.com/images/I/81NxgklKZlL._SY425_.jpg",
      },
       {
        title: "The Seven Dials Mystery",
        cover: "https://m.media-amazon.com/images/I/713JnbcDFVL._SY425_.jpg",
      },
      {
        title: "Murder on the Orient Express (Poirot)",
        cover: "https://m.media-amazon.com/images/I/61S4V6tYq6L._SY425_.jpg",
      },
       {
        title: "Black Coffee",
        cover: "https://m.media-amazon.com/images/I/71ynXPx70BL._SY425_.jpg",
      },
      {
        title: "The ABC Murders",
        cover: "https://m.media-amazon.com/images/I/71ScnjyRQEL._SY425_.jpg",
      },
      {
        title: "The Official Agatha Christie Puzzle Book",
        cover: "https://m.media-amazon.com/images/I/81qGMVgmnYL._SY425_.jpg",
      },
      {
        title: "The Unexpected Guest",
        cover: "https://m.media-amazon.com/images/I/7124uVYA+jL._SY425_.jpg",
      },
    ],
  },
    {
    name: "Franz Kafka",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvzLmltqNeURHX2kx73T0g6Nq3M04X4ltcSwuXpi7xzNVcTHUv",
    books: [
      {
        title: "Murder on the Orient Express",
        cover: "https://m.media-amazon.com/images/I/51vb1tH5gqL._SX324_BO1,204,203,200_.jpg",
      },
      {
        title: "And Then There Were None",
        cover: "https://m.media-amazon.com/images/I/51e9pP0lhML._SX324_BO1,204,203,200_.jpg",
      },
       {
        title: "The Seven Dials Mystery",
        cover: "https://m.media-amazon.com/images/I/713JnbcDFVL._SY425_.jpg",
      },
      {
        title: "Murder on the Orient Express (Poirot)",
        cover: "https://m.media-amazon.com/images/I/61S4V6tYq6L._SY425_.jpg",
      },
       {
        title: "Black Coffee",
        cover: "https://m.media-amazon.com/images/I/71ynXPx70BL._SY425_.jpg",
      },
      {
        title: "The ABC Murders",
        cover: "https://m.media-amazon.com/images/I/71ScnjyRQEL._SY425_.jpg",
      },
      {
        title: "The Official Agatha Christie Puzzle Book",
        cover: "https://m.media-amazon.com/images/I/81qGMVgmnYL._SY425_.jpg",
      },
      {
        title: "The Unexpected Guest",
        cover: "https://m.media-amazon.com/images/I/7124uVYA+jL._SY425_.jpg",
      },
    ],
  },
    {
    name: "Danielle Steel",
    img: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcS9WqpoFcKJBqZYjy6M6sYrxowXD0gqIrNAZZgiIGOzOHvbyxpt",
    books: [
      {
        title: "Murder on the Orient Express",
        cover: "https://m.media-amazon.com/images/I/51vb1tH5gqL._SX324_BO1,204,203,200_.jpg",
      },
      {
        title: "And Then There Were None",
        cover: "https://m.media-amazon.com/images/I/51e9pP0lhML._SX324_BO1,204,203,200_.jpg",
      },
       {
        title: "The Seven Dials Mystery",
        cover: "https://m.media-amazon.com/images/I/713JnbcDFVL._SY425_.jpg",
      },
      {
        title: "Murder on the Orient Express (Poirot)",
        cover: "https://m.media-amazon.com/images/I/61S4V6tYq6L._SY425_.jpg",
      },
       {
        title: "Black Coffee",
        cover: "https://m.media-amazon.com/images/I/71ynXPx70BL._SY425_.jpg",
      },
      {
        title: "The ABC Murders",
        cover: "https://m.media-amazon.com/images/I/71ScnjyRQEL._SY425_.jpg",
      },
      {
        title: "The Official Agatha Christie Puzzle Book",
        cover: "https://m.media-amazon.com/images/I/81qGMVgmnYL._SY425_.jpg",
      },
      {
        title: "The Unexpected Guest",
        cover: "https://m.media-amazon.com/images/I/7124uVYA+jL._SY425_.jpg",
      },
    ],
  },
    {
    name: "John Grisham",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/John_Grisham_2009.jpg/200px-John_Grisham_2009.jpg",
    books: [
      {
        title: "Murder on the Orient Express",
        cover: "https://m.media-amazon.com/images/I/51vb1tH5gqL._SX324_BO1,204,203,200_.jpg",
      },
      {
        title: "And Then There Were None",
        cover: "https://m.media-amazon.com/images/I/51e9pP0lhML._SX324_BO1,204,203,200_.jpg",
      },
       {
        title: "The Seven Dials Mystery",
        cover: "https://m.media-amazon.com/images/I/713JnbcDFVL._SY425_.jpg",
      },
      {
        title: "Murder on the Orient Express (Poirot)",
        cover: "https://m.media-amazon.com/images/I/61S4V6tYq6L._SY425_.jpg",
      },
       {
        title: "Black Coffee",
        cover: "https://m.media-amazon.com/images/I/71ynXPx70BL._SY425_.jpg",
      },
      {
        title: "The ABC Murders",
        cover: "https://m.media-amazon.com/images/I/71ScnjyRQEL._SY425_.jpg",
      },
      {
        title: "The Official Agatha Christie Puzzle Book",
        cover: "https://m.media-amazon.com/images/I/81qGMVgmnYL._SY425_.jpg",
      },
      {
        title: "The Unexpected Guest",
        cover: "https://m.media-amazon.com/images/I/7124uVYA+jL._SY425_.jpg",
      },
    ],
  },
];

export default function PopularAuthors() {
  const [selectedAuthor, setSelectedAuthor] = useState(null);

  return (
    <>
    <Navbar/>
    <div className="container mx-auto px-6 py-20">
      <div className="font-bold text-[40px] text-center my-10">
        {!selectedAuthor ? "Popular Authors" : `${selectedAuthor.name}'s Books`}
      </div>

      {/* 🔹 Show Authors in Grid */}
      {!selectedAuthor && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
          {authors.map((author, idx) => (
            <div
              key={idx}
              className="text-center cursor-pointer"
              onClick={() => setSelectedAuthor(author)}
            >
              <img
                className="border-2 rounded-full border-slate-950 w-28 h-28 object-cover mx-auto hover:scale-110 transition-transform"
                src={author.img}
                alt={author.name}
              />
              <h1 className="mt-2 text-lg font-medium">{author.name}</h1>
            </div>
          ))}
        </div>
      )}

      {/* 🔹 Show Books of Selected Author */}
      {selectedAuthor && (
        <div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
            {selectedAuthor.books.map((book, idx) => (
              <div key={idx} className="text-center">
                <img
                  className="rounded-xl shadow-lg w-40 h-56 mx-auto hover:scale-105 transition-transform"
                  src={book.cover}
                  alt={book.title}
                />
                <h1 className="mt-2 text-lg font-medium">{book.title}</h1>
              </div>
            ))}
          </div>

          {/* 🔙 Back Buttons */}
          <div className="text-center mt-6 space-x-4">
            <button
              onClick={() => setSelectedAuthor(null)}
              className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800"
            >
              ← Back to Authors
            </button>

            <Link
              to="/Library"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              🏛 Back to Library
            </Link>
          </div>
        </div>
      )}
    </div>
    </>
  );
}
