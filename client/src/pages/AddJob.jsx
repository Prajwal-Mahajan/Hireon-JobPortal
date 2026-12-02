import React, { useEffect, useRef, useState, useContext } from "react";
import Quill from "quill";
import { JobCategories, JobLocations, assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";

const AddJob = () => {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("Bangalore");
  const [category, setCategory] = useState("Programming");
  const [level, setLevel] = useState("Beginner");
  const [salary, setSalary] = useState(0);

  const { setJobs } = useContext(AppContext);

  const editorRef = useRef(null);
  const quillRef = useRef(null);

  const onSubmitHandler = (e) => {
    e.preventDefault();

    const newJob = {
      _id: Date.now().toString(),
      title,
      location,
      category,
      level,
      salary,
      description: quillRef.current.root.innerHTML,
      companyId: {
        _id: "mock_company_id",
        name: "Your Company",
        email: "recruiter@example.com",
        image: assets.company_icon,
      },
      date: Date.now(),
    };

    setJobs((prevJobs) => [newJob, ...prevJobs]);

    // Reset form
    setTitle("");
    setSalary(0);
    if (quillRef.current) quillRef.current.root.innerHTML = "";
    alert("Job added successfully!");
  };

  useEffect(() => {
    // Initiate Quill only once
    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, {
        theme: "snow",
      });
    }
  }, []);

  return (
    <form onSubmit={onSubmitHandler} className="w-full p-4 sm:p-6 flex flex-col items-start gap-3">
      <div className="w-full">
        <p className="mb-2">Job Title</p>
        <input
          type="text"
          placeholder="Type here"
          onChange={(e) => setTitle(e.target.value)}
          value={title}
          required
          className="w-full max-w-lg px-3 py-2 border-2 border-gray-300 rounded text-base sm:text-sm"
        />
      </div>
      <div className="w-full max-w-lg">
        <p className="my-2">Job Description</p>
        <div ref={editorRef}></div>
      </div>

      <div className="flex flex-col md:flex-row flex-wrap gap-3 w-full max-w-lg md:max-w-none md:gap-8">
        <div className="w-full md:w-auto">
          <p className="mb-2">Job Category</p>
          <select
            className="w-full px-3 py-2 border-2 border-gray-300 rounded text-base sm:text-sm"
            onChange={(e) => setCategory(e.target.value)}
          >
            {JobCategories.map((category, index) => (
              <option key={index} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="w-full md:w-auto">
          <p className="mb-2">Job Location </p>
          <select
            className="w-full px-3 py-2 border-2 border-gray-300 rounded text-base sm:text-sm"
            onChange={(e) => setLocation(e.target.value)}
          >
            {JobLocations.map((location, index) => (
              <option key={index} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        <div className="w-full md:w-auto">
          <p className="mb-2">Job Level</p>
          <select
            className="w-full px-3 py-2 border-2 border-gray-300 rounded text-base sm:text-sm"
            onChange={(e) => setLevel(e.target.value)}
          >
            <option value="Beginner level"> Beginner level</option>
            <option value="Intermediate level"> Intermediate level</option>
            <option value="Senior level"> Senior level</option>
          </select>
        </div>
      </div>
      <div className="w-full sm:w-auto">
        <p className="mb-2">Job Salary</p>
        <input
          min={0}
          className="w-full px-3 py-2 border-2 border-gray-300 rounded sm:w-[120px] text-base sm:text-sm"
          onChange={(e) => setSalary(e.target.value)}
          type="Number"
          placeholder="2500"
        />
      </div>
      <button className="w-28 py-3 mt-4 bg-black text-white rounded">
        ADD
      </button>
    </form>
  );
};

export default AddJob;
