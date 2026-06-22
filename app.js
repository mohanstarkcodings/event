const express = require("express");

const path = require("path");

const dotenv = require("dotenv");

const ParticipantViewEvent = require("./apis/participant/ViewEvent.js");
const ParticipantRegistration = require("./apis/participant/Registration.js");

const OrganiserEventManagement = require("./apis/organiser/EventManagement.js");
const OrganiserRegistrationMonitor = require("./apis/organiser/RegistrationMonitor.js");

const admin = require("./apis/SystemAdmin/admin.js");

const signupmodule = require("./auth/signup.js");

const loginmodule = require("./auth/login.js");

const passport = require("passport");
const oauthmodule = require("./auth/OAuth/googleoauth.js");
require("./auth/OAuth/passport.js");

require("./auth/authorisation.js");

const searchmodule=require("./apis/search.js");

const { router: dbRouter } = require("./db.js");

require("dotenv").config();

const app = express();

app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/db", dbRouter);

app.use("/participant/viewevent", ParticipantViewEvent);
app.use("/participant/registration", ParticipantRegistration);

app.use("/organiser/eventmanagement", OrganiserEventManagement);
app.use("/organiser/registrationmonitor", OrganiserRegistrationMonitor);

app.use("/systemadmin", admin);

app.use("/signup", signupmodule);

app.use("/login", loginmodule);

app.use("/oauth", oauthmodule);
app.use(passport.initialize());

app.use("/events/search", searchmodule);

app.get("/signin", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "googlelogin.html"));
});

app.get("/success", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "success.html"));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});