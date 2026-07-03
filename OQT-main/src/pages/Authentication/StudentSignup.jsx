import React, { useMemo, useState } from "react";
import "../../style/Authentication/StudentSignup.css";

import { Country, City } from "country-state-city";
import { Base_URL } from "../../Config";
import { useAuth } from "../../context/auth";
import { useNavigate } from "react-router-dom";

export default function SignupScreenStudent() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [profile, setProfile] = useState(null);
  const [preview, setPreview] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [date, setDate] = useState("");
  const [gender, setGender] = useState("Male");

  const [cities, setCities] = useState([]);
  const [city, setCity] = useState("");

  const [timezonelist, setTimezoneList] = useState([]);
  const [timezone, setTimezone] = useState("");

  const [subject, setSubject] = useState("Nazra");
  const [checkGuardian, setCheckGuardian] =
    useState(false);

  const [preferredTutor, setPreferredTutor] =
    useState("");

  const [password, setPassword] = useState("");
  const [confirmpassword, setConfirmPassword] =
    useState("");

  const [loading, setLoading] = useState(false);

  const countriesList = useMemo(() => {
    return Country.getAllCountries();
  }, []);

  const preferredList = [
    { label: "Male", value: "Male" },
    { label: "Female", value: "Female" },
    { label: "Both", value: "Both" },
  ];

  const selectImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (
      file.type !== "image/png" &&
      file.type !== "image/jpeg"
    ) {
      alert("Invalid Image Type");
      return;
    }

    setProfile(file);
    setPreview(URL.createObjectURL(file));

    alert("Image Selected Successfully");
  };

  const onCountryChange = (e) => {
    const selectedCountry = countriesList.find(
      (c) => c.isoCode === e.target.value
    );

    if (!selectedCountry) return;

    setCountry(selectedCountry.name);

    const cityList =
      City.getCitiesOfCountry(
        selectedCountry.isoCode
      ) || [];

    setCities(cityList);

    const timezoneList =
      selectedCountry.timezones || [];

    setTimezoneList(timezoneList);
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

    if (!country) {
      alert("Please select the country");
      return false;
    }

    if (!city) {
      alert("Please select the city");
      return false;
    }

    if (!timezone) {
      alert("Please select the timezone");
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
      alert("Please confirm password");
      return false;
    }

    if (password !== confirmpassword) {
      alert("Passwords are not same");
      return false;
    }

    if (!profile) {
      alert("Select profile picture");
      return false;
    }

    if (!date) {
      alert("Select date of birth");
      return false;
    }

    return true;
  };

  const onSignup = async (e) => {
    e.preventDefault();

    try {
      const isValid = validate();

      if (!isValid) return;

      setLoading(true);

      const payload = {
        name,
        email,
        password,
        gender,
        dateOfBirth: date,
        userType: checkGuardian
          ? "Guardian"
          : "Student",
        country,
        city,
        preferred_tutor: preferredTutor,
        timezone,
        subject,
      };

      const formdata = new FormData();

      formdata.append("image", profile);
      formdata.append(
        "data",
        JSON.stringify(payload)
      );

      const url = checkGuardian
        ? "Guardian/addGuardian"
        : "Students/addStudent";

      const response = await fetch(
        Base_URL + url,
        {
          method: "POST",
          body: formdata,
        }
      );

      const data = await response.json();

      if (!data.success) {
        alert("Email Already Exists");
        return;
      }

      if (response.ok) {
        await login(data?.data);

        alert("Signup successful");

        navigate(
          checkGuardian
            ? "/guardian-dashboard"
            : "/student-dashboard"
        );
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
    } catch (error) {
      console.log(error);

      alert(
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="student-signup-container">
      <div className="signup-card">
        <div className="signup-header">
          <button
            className="back-btn"
            onClick={() => navigate(-1)}
          >
            ←
          </button>

          <h1>Create Account</h1>
        </div>

        <form onSubmit={onSignup}>
          <div className="image-section">
            {preview ? (
              <img src={preview} alt="profile" />
            ) : (
              <div className="placeholder">
                No Image
              </div>
            )}

            <label className="upload-btn">
              Edit
              <input
                type="file"
                accept="image/png,image/jpeg"
                hidden
                onChange={selectImage}
              />
            </label>
          </div>

          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
          />

          <input
            type="date"
            value={date}
            onChange={(e) =>
              setDate(e.target.value)
            }
          />

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <div className="radio-group">
            <span>Gender:</span>

            <label>
              <input
                type="radio"
                checked={gender === "Male"}
                onChange={() =>
                  setGender("Male")
                }
              />
              Male
            </label>

            <label>
              <input
                type="radio"
                checked={gender === "Female"}
                onChange={() =>
                  setGender("Female")
                }
              />
              Female
            </label>
          </div>

          <select onChange={onCountryChange}>
            <option>Select Country</option>

            {countriesList.map((country) => (
              <option
                key={country.isoCode}
                value={country.isoCode}
              >
                {country.name}
              </option>
            ))}
          </select>

          {cities.length > 0 && (
            <select
              value={city}
              onChange={(e) =>
                setCity(e.target.value)
              }
            >
              <option>Select City</option>

              {cities.map((cityItem, index) => (
                <option
                  key={index}
                  value={cityItem.name}
                >
                  {cityItem.name}
                </option>
              ))}
            </select>
          )}

          {timezonelist.length > 0 && (
            <select
              value={timezone}
              onChange={(e) =>
                setTimezone(e.target.value)
              }
            >
              <option>Select Timezone</option>

              {timezonelist.map(
                (tz, index) => (
                  <option
                    key={index}
                    value={tz.zoneName}
                  >
                    {tz.zoneName}
                  </option>
                )
              )}
            </select>
          )}

          <div className="radio-group">
            <span>I want to learn:</span>

            <label>
              <input
                type="radio"
                checked={subject === "Nazra"}
                onChange={() =>
                  setSubject("Nazra")
                }
              />
              Nazra
            </label>

            <label>
              <input
                type="radio"
                checked={
                  subject === "Tajweed"
                }
                onChange={() =>
                  setSubject("Tajweed")
                }
              />
              Tajweed
            </label>

            <label>
              <input
                type="radio"
                checked={subject === "Hifz"}
                onChange={() =>
                  setSubject("Hifz")
                }
              />
              Hifz
            </label>
          </div>

          <select
            value={preferredTutor}
            onChange={(e) =>
              setPreferredTutor(
                e.target.value
              )
            }
          >
            <option>
              Select Preferred Tutor
            </option>

            {preferredList.map((item, index) => (
              <option
                key={index}
                value={item.value}
              >
                {item.label}
              </option>
            ))}
          </select>

          <div className="radio-group">
            <span>Are you Guardian?</span>

            <label>
              <input
                type="radio"
                checked={checkGuardian}
                onChange={() =>
                  setCheckGuardian(true)
                }
              />
              Yes
            </label>

            <label>
              <input
                type="radio"
                checked={!checkGuardian}
                onChange={() =>
                  setCheckGuardian(false)
                }
              />
              No
            </label>
          </div>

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
              setConfirmPassword(
                e.target.value
              )
            }
          />

          <button
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Loading..."
              : "Sign Up"}
          </button>

          <div className="login-link">
            <p>
              Do you have an account?
            </p>

            <span
              onClick={() =>
                navigate("/login")
              }
            >
              Login
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}