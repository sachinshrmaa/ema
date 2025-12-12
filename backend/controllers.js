const EVENTS = [
  {
    id: 1,
    title: "Music Concert",
    description: "A live music concert featuring popular bands.",
    date: "2023-10-15",
    location: "New York City",
    price: 499,
  },
];

const apiHealthCheck = (req, res) => {
  return res.json({
    status: "server is on port 3000",
    statusCode: 200,
  });
};

const getAllEvents = (req, res) => {
  return res.json({
    status: "success",
    statusCode: 200,
    data: EVENTS,
  });
};

// const getSingleEvent = (req, res) => {};

// const createEvent = (req, res) => {};

// const searchEvents = (req, res) => {};

module.exports = {
  apiHealthCheck,
  getAllEvents,
  // getSingleEvent,
  // createEvent,
  // searchEvents,
};
