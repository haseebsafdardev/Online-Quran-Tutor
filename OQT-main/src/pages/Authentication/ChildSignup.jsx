// ChildSignup.jsx

import React, { useMemo, useState } from "react";
//import "./ChildSignup.css";
import { Country } from "country-state-city";
import { Base_URL } from "../../Config";
import { useAuth } from "../../context/auth";
import { useNavigate } from "react-router-dom";
import '../../style/Authentication/childSignup.css'
export default function ChildSignup() {
  const navigate = useNavigate();
  const { login, user } = useAuth();

  const [profile, setPicture] = useState(null);
  const [preview, setPreview] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [date, setDate] = useState("");
  const [gender, setGender] = useState("Male");
  const [city, setCity] = useState("");
  const [timezonelist, setTimezoneList] = useState([]);
  const [timezone, setTimezone] = useState("");
  const [subject, setSubject] = useState("Nazra");
  const [preferredTutor, setPreferredTutor] = useState("");
  const [password, setPassword] = useState("");
  const [confirmpassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const countriesList = useMemo(() => {
    return Country.getAllCountries();
  }, []);

  const preferredList = ["Male", "Female", "Both"];

  const selectImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (
      file.type !== "image/png" &&
      file.type !== "image/jpeg" &&
      file.type !== "image/jpg"
    ) {
      alert("Invalid image type!");
      return;
    }

    setPicture(file);
    setPreview(URL.createObjectURL(file));
  };

  const onCountryChange = (e) => {
    const selectedCountry = e.target.value;

    setCountry(selectedCountry);

    const allCountries = Country.getAllCountries();

    const formattedCountry = allCountries.find(
      (pk) => pk.name === selectedCountry
    );

    if (formattedCountry) {
      const timezoneList = formattedCountry.timezones || [];

      const countryTimeZoneList = timezoneList.map((cL) => ({
        ...cL,
        label: `${cL.tzName} (${cL.zoneName})`,
      }));

      setTimezoneList(countryTimeZoneList);
    }
  };

  const validate = () => {
    if (!name.trim()) {
      alert("Please fill the fullname");
      return false;
    }

    if (!email.trim()) {
      alert("Please fill the email");
      return false;
    }

    if (!gender) {
      alert("Please select gender");
      return false;
    }

    if (!country) {
      alert("Please select country");
      return false;
    }

    if (!city) {
      alert("Please enter city");
      return false;
    }

    if (!timezone) {
      alert("Please select timezone");
      return false;
    }

    if (!preferredTutor) {
      alert("Please select preferred tutor");
      return false;
    }

    if (!password) {
      alert("Please enter password");
      return false;
    }

    if (!confirmpassword) {
      alert("Please enter confirm password");
      return false;
    }

    if (password !== confirmpassword) {
      alert("Passwords do not match");
      return false;
    }

    if (!profile) {
      alert("Please select profile image");
      return false;
    }

    if (!date) {
      alert("Please select date of birth");
      return false;
    }

    return true;
  };

  const onSignup = async () => {
    try {
      const isValid = validate();

      if (!isValid) return;

      setLoading(true);

      const formdata = new FormData();

      const payload = {
        guardianID: user?.userID,
        name,
        email,
        password,
        gender,
        dateOfBirth: date,
        userType: "Child",
        country,
        city,
        timezone,
        preferred_tutor: preferredTutor,
        subject,
      };

      formdata.append("childImage", profile);
      formdata.append("children", JSON.stringify(payload));

      const response = await fetch(
        `${Base_URL}Children/addChild`,
        {
          method: "POST",
          body: formdata,
        }
      );

      const data = await response.json();

      console.log(data);

      if (!data.success) {
        alert("Email Already Exists");
        return;
      }

      if (response.ok) {
        await login(data?.data);

        alert("Signup successful");

        navigate("/guardian-dashboard");
      } else {
        alert(data.message || "Signup Failed!");
      }

      setName("");
      setEmail("");
      setCountry("");
      setCity("");
      setTimezone("");
      setDate("");
      setGender("Male");
      setSubject("Nazra");
      setPassword("");
      setConfirmPassword("");
      setPicture(null);
      setPreview(null);
    } catch (error) {
      console.log(error);
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="child-signup-container">
      <div className="signup-header">
        <button
          className="back-btn"
          onClick={() => navigate(-1)}
        >
          ←
        </button>

        <h1>Create Account</h1>
      </div>

      <div className="signup-form">
        <div className="image-section">
          {preview ? (
            <img
              src={preview}
              alt="profile"
              className="profile-image"
            />
          ) : (
            <div className="no-image">
              No Image
            </div>
          )}

          <label className="upload-btn">
            Edit
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={selectImage}
            />
          </label>
        </div>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="radio-group">
          <span>Gender:</span>

          <label>
            <input
              type="radio"
              checked={gender === "Male"}
              onChange={() => setGender("Male")}
            />
            Male
          </label>

          <label>
            <input
              type="radio"
              checked={gender === "Female"}
              onChange={() => setGender("Female")}
            />
            Female
          </label>
        </div>

        <select
          value={country}
          onChange={onCountryChange}
        >
          <option value="">Select Country</option>

          {countriesList.map((item) => (
            <option
              key={item.isoCode}
              value={item.name}
            >
              {item.name}
            </option>
          ))}
        </select>

        {country && (
          <input
            type="text"
            placeholder="Enter City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        )}

        {timezonelist.length > 0 && (
          <select
            value={timezone}
            onChange={(e) =>
              setTimezone(e.target.value)
            }
          >
            <option value="">
              Select Timezone
            </option>

            {timezonelist.map((item, index) => (
              <option
                key={index}
                value={item.zoneName}
              >
                {item.label}
              </option>
            ))}
          </select>
        )}

        <div className="section-title">
          I want to learn
        </div>

        <div className="radio-group">
          {["Nazra", "Tajweed", "Hifz"].map(
            (item) => (
              <label key={item}>
                <input
                  type="radio"
                  checked={subject === item}
                  onChange={() => setSubject(item)}
                />
                {item}
              </label>
            )
          )}
        </div>

        <div className="section-title">
          Select Preferred Tutor
        </div>

        <select
          value={preferredTutor}
          onChange={(e) =>
            setPreferredTutor(e.target.value)
          }
        >
          <option value="">
            Select Preferred Tutor
          </option>

          {preferredList.map((item) => (
            <option
              key={item}
              value={item}
            >
              {item}
            </option>
          ))}
        </select>

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Enter Confirm Password"
          value={confirmpassword}
          onChange={(e) =>
            setConfirmPassword(e.target.value)
          }
        />

        <button
          className="signup-btn"
          onClick={onSignup}
          disabled={loading}
        >
          {loading ? "Loading..." : "Sign Up"}
        </button>

        <div className="login-link">
          <span>
            Do you have an Account?
          </span>

          <button
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}