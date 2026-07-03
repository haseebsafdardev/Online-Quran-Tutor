import React, { useMemo, useState } from "react";
import "../../style/Authentication/TutorSignup.css";

import { Country, City } from "country-state-city";
import { Base_URL } from "../../Config";


export default function TutorSignup() {
  const [profile, setProfile] = useState(null);
  const [preview, setPreview] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("Male");

  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [timezone, setTimezone] = useState("");

  const [date, setDate] = useState("");

  const [subjects, setSubjects] = useState([]);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [cities, setCities] = useState([]);
  const [timezones, setTimezones] = useState([]);

  const [loading, setLoading] = useState(false);

  const countriesList = useMemo(() => {
    return Country.getAllCountries();
  }, []);

  const selectImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setProfile(file);
    setPreview(URL.createObjectURL(file));
  };

  const onCountryChange = (e) => {
    const selectedCountry = countriesList.find(
      (c) => c.isoCode === e.target.value
    );

    setCountry(selectedCountry.name);

    const cityList =
      City.getCitiesOfCountry(selectedCountry.isoCode) ||
      [];

    setCities(cityList);

    setTimezones(selectedCountry.timezones || []);
  };

  const toggleSubject = (name) => {
    setSubjects((prev) =>
      prev.includes(name)
        ? prev.filter((s) => s !== name)
        : [...prev, name]
    );
  };

  const validate = () => {
    if (!name) return alert("Enter name");
    if (!email) return alert("Enter email");
    if (!country) return alert("Select country");
    if (!city) return alert("Select city");
    if (!timezone) return alert("Select timezone");
    if (!profile) return alert("Select image");
    if (subjects.length === 0)
      return alert("Select subjects");
    if (password !== confirmPassword)
      return alert("Passwords do not match");

    return true;
  };

  const onSignup = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setLoading(true);

      const payload = {
        name,
        email,
        password,
        gender,
        dateOfBirth: date,
        userType: "Tutor",
        country,
        city,
        timezone,
        subjectList: subjects.map((s) => ({
          name: s,
        })),
      };

      const formData = new FormData();

      formData.append("tutorImage", profile);
      formData.append("tutor", JSON.stringify(payload));

      const response = await fetch(
        Base_URL + "Tutor/addTutor",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!data.success) {
        alert("Signup failed");
        return;
      }

      alert("Tutor signup successful");
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="tutor-signup-container">
      <div className="signup-card">
        <h1>Tutor Signup</h1>

        <form onSubmit={onSignup}>
          <div className="image-section">
            {preview ? (
              <img src={preview} alt="profile" />
            ) : (
              <div className="placeholder">
                No Image
              </div>
            )}

            <input
              type="file"
              onChange={selectImage}
            />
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
              onChange={(e) =>
                setCity(e.target.value)
              }
            >
              <option>Select City</option>

              {cities.map((cityItem, index) => (
                <option key={index}>
                  {cityItem.name}
                </option>
              ))}
            </select>
          )}

          {timezones.length > 0 && (
            <select
              onChange={(e) =>
                setTimezone(e.target.value)
              }
            >
              <option>Select Timezone</option>

              {timezones.map((tz, index) => (
                <option
                  key={index}
                  value={tz.zoneName}
                >
                  {tz.zoneName}
                </option>
              ))}
            </select>
          )}

          <div className="checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={subjects.includes("Nazra")}
                onChange={() =>
                  toggleSubject("Nazra")
                }
              />
              Nazra
            </label>

            <label>
              <input
                type="checkbox"
                checked={subjects.includes(
                  "Tajweed"
                )}
                onChange={() =>
                  toggleSubject("Tajweed")
                }
              />
              Tajweed
            </label>

            <label>
              <input
                type="checkbox"
                checked={subjects.includes("Hifz")}
                onChange={() =>
                  toggleSubject("Hifz")
                }
              />
              Hifz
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
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) =>
              setConfirmPassword(e.target.value)
            }
          />

          <button type="submit" disabled={loading}>
            {loading ? "Loading..." : "Sign Up"}
          </button>
        </form>
      </div>
    </div>
  );
}