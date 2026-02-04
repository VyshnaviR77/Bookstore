// model name
const books = require("../models/bookModel");
const stripe = require("stripe")(
  process.env.STRIPE
);

exports.addBookController = async (req, res) => {
  console.log("inside addbookController");
  // console.log(req.body); //undefined
  // console.log(req.files);

  // destructed
  const {
    title,
    author,
    noofpages,
    ImgeUrl,
    price,
    discountPrice,
    abstract,
    publisher,
    language,
    isbn,
    category,
  } = req.body;
  var uploadImages = [];
  req.files.map((item) => uploadImages.push(item.filename));

  const UserEmail = req.payload;
  console.log(UserEmail);

  try {
    const exitingBook = await books.findOne({ title, UserEmail });
    console.log(exitingBook);

    if (exitingBook) {
      res.status(404).json("Book Already exists");
    } else {
      const newBook = new books({
        title,
        author,
        noofpages,
        ImgeUrl,
        price,
        discountPrice,
        abstract,
        publisher,
        language,
        isbn,
        category,
        uploadImages,
        UserEmail,
      });
      console.log(newBook);

      await newBook.save();
      res.status(200).json(newBook);
    }
  } catch (err) {
    res.status(500).json(err);
  }
};

// homebook
exports.getHomeBookController = async (req, res) => {
  console.log("inside  getHomeBookController");
  try {
    const homeBooks = await books.find().sort({ _id: -1 }).limit(4);
    res.status(200).json(homeBooks);
  } catch (err) {
    res.status(500).json(err);
  }
};

// all-books
exports.getAllBooksController = async (req, res) => {
  console.log("inside  getallBooksController");
  console.log(req.query);
  const search = req.query.search || '';
  const email = req.payload;
  console.log(email);

  try {
    const query = {
      title: {
        $regex: search,
        $options: "i",
      },
      UserEmail: { $ne: email },
    };

    const allBooks = await books.find(query);
    res.status(200).json(allBooks);
  } catch (err) {
    res.status(500).json(err);
  }
};
// getid book
exports.getIdBookController = async (req, res) => {
  console.log("inside  getIdBooksController");
  const { id } = req.params;
  console.log("ID RECEIVED:", id);

  try {
    const getBook = await books.findOne({ _id: id });
    res.status(200).json(getBook);
  } catch (err) {
    res.status(500).json(err);
  }
};

exports.getAllAdminBookController = async (req, res) => {
  console.log("inside  getIdBooksController");
  try {
    const book = await books.find();
    res.status(200).json(book);
  } catch (err) {
    res.status(500).json(err);
  }
};

exports.approvedBookController = async (req, res) => {
  console.log("inside approvedBookController");
  const { id } = req.params;
  try {
    const updateBook = await books.findByIdAndUpdate(
      { _id: id },
      { status: "Approved" },
      { new: true }
    );
    res.status(200).json(updateBook);
  } catch {
    res.status(500).json(err);
  }
};

// to get all books added by user
exports.getAllUserBookController = async (req, res) => {
  console.log("inside getAllUserBookController");
  const email = req.payload;
  try {
    const booklist = await books.find({ UserEmail: email });
    res.status(200).json(booklist);
  } catch {
    res.status(500).json(err);
  }
};

// to get all books bought by user
exports.getAllUserBoughtBookController = async (req, res) => {
  console.log("inside getAllUserBoughtBookController");
  const email = req.payload;
  try {
    const booklist = await books.find({ bought: email });
    res.status(200).json(booklist);
  } catch {
    res.status(500).json(err);
  }
};

// delete user book
exports.deleteUserBoughtBookController = async (req, res) => {
  console.log("inside deleteUserBoughtBookController");
  const { id } = req.params;
  try {
    const deletebook = await books.findByIdAndDelete({ _id: id });
    res.status(200).json(deletebook);
  } catch {
    res.status(500).json(err);
  }
};

// make payment
exports.makePaymentController = async (req, res) => {
  console.log("inside makePaymentkController");
  const {
    _id,
    title,
    author,
    noofpages,
    ImgeUrl,
    price,
    discountPrice,
    abstract,
    publisher,
    language,
    isbn,
    category,
    uploadImages,
    status,
    UserEmail,
  } = req.body;
  const bought = req.payload;
  try {
    console.log("inside try");

    const exitingbook = await books.findByIdAndUpdate(
      { _id: _id },
      { status: "Sold", bought },
      { new: true }
    );
    console.log(exitingbook);

    // create checkout seseeion
    const line_items = [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: title,
            description: `${author},${publisher}`,
            images: [ImgeUrl],
            metadata: {
              title: title,
              author: author,
              noofpages: noofpages,
              ImgeUrl: ImgeUrl,
              price: `${price}`,
              discountPrice: `${discountPrice}`,
              abstract: abstract,
              publisher: publisher,
              language: language,
              isbn: isbn,
              category: category,
              status: "Sold",
              UserEmail: UserEmail,

              bought: bought,
            },


          },
          unit_amount: Math.round(discountPrice * 100) //cent-dollar conversion
        },
        quantity: 1
      }
    ]
    const session = await stripe.checkout.sessions.create({
      // purchase using card
      payment_method_types: ["card"],
      // details of product that is purchasing
      line_items: line_items,
      // if the payment is succesfull -the url to be show
      success_url: "http://localhost:5173/payment-success",
      // mode payment
      mode: "payment",
      //   if the payment is failed-the url to be show
      cancel_url: "http://localhost:5173/payment-error",
    });

    console.log(session);

    res.status(200).json({ url: session.url })

  }
  catch {
    res.status(500).json(err.message);
  }
}
