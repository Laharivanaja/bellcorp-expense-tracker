const Transaction = require("../models/Transaction");


// ✅ ADD TRANSACTION
exports.addTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.create({
      ...req.body,
      userId: req.user.id
    });

    res.status(201).json(transaction);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ✅ GET TRANSACTIONS (Pagination + Search + Filters + Sorting)
exports.getTransactions = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = 10;

    const search = req.query.search || "";
    const category = req.query.category || "All";
    const min = Number(req.query.min) || 0;
    const max = Number(req.query.max) || Number.MAX_SAFE_INTEGER;
    const sort = req.query.sort || "desc";

    const query = {
      userId: req.user.id,
      title: { $regex: search, $options: "i" },
      amount: { $gte: min, $lte: max }
    };

    // ✅ Category filter
    if (category !== "All") {
      query.category = category;
    }

    // ✅ Sorting logic
    const sortOption = sort === "asc" ? 1 : -1;

    const transactions = await Transaction.find(query)
      .sort({ amount: sortOption })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json(transactions);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ✅ DELETE TRANSACTION
exports.deleteTransaction = async (req, res) => {
  try {
    await Transaction.findByIdAndDelete(req.params.id);

    res.json({ message: "Transaction deleted" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
