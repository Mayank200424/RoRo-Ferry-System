import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const AddFerryForm = () => {
  const getExecutivePrice = (classes = []) => {
    const execClass = classes.find((cls) => cls.name === "Executive");
    return execClass ? Number(execClass.price) || 0 : 0;
  };

  const ensurePassengerCategory = (categories = [], classes = []) => {
    const execPrice = getExecutivePrice(classes);
    const passengerIndex = categories.findIndex((cat) => cat.name === "Passenger");
    if (passengerIndex === -1) {
      return [{ name: "Passenger", price: execPrice }, ...categories];
    }
    return categories.map((cat, idx) =>
      idx === passengerIndex ? { ...cat, price: execPrice } : cat
    );
  };

  const [formData, setFormData] = useState(() => ({
    name: "",
    ferryCode: "",
    status: "active",
    classes: [
      {
        name: "Executive",
        price: "",
        seats: [{ seatNumber: "", isBooked: false }],
      },
    ],
    categories: ensurePassengerCategory([{ name: "Passenger", price: 0 }]),
  }));

  const classOptions = ["Executive", "Sleeper", "Business", "Room"];
  const categoryOptions = ["Passenger", "Car", "Bike", "Bus"];
  const navigate = useNavigate();

  const syncPassengerPrice = (data) => {
    return {
      ...data,
      categories: ensurePassengerCategory(data.categories, data.classes),
    };
  };

  const handleChange = (e, index, seatIndex, type) => {
    const { name, value } = e.target;
    const updatedData = [...formData[type]];

    if (seatIndex !== undefined) {
      updatedData[index].seats[seatIndex][name] = value;
    } else {
      if (!(type === "classes" && name === "name" && index === 0)) {
        updatedData[index][name] = value;
      }
    }
    let updatedForm = { ...formData, [type]: updatedData };

    if (type === "classes") {
      updatedForm = syncPassengerPrice(updatedForm);
    } else if (type === "categories" && name === "name" && value === "Passenger") {
      updatedForm = syncPassengerPrice(updatedForm);
    }

    setFormData(updatedForm);
  };

  const addClass = () => {
    setFormData((prev) => {
      const updated = {
        ...prev,
        classes: [
          ...prev.classes,
          { name: "", price: "", seats: [{ seatNumber: "", isBooked: false }] },
        ],
      };
      return syncPassengerPrice(updated);
    });
  };

  const addSeat = (index) => {
    const updatedClasses = [...formData.classes];
    updatedClasses[index].seats.push({ seatNumber: "", isBooked: false });
    setFormData({ ...formData, classes: updatedClasses });
  };

  const addCategory = () => {
    setFormData((prev) => {
      const categories = [
        ...prev.categories,
        { name: "", price: "" },
      ].filter(
        (cat, idx, arr) =>
          cat.name !== "Passenger" || arr.findIndex((c) => c.name === "Passenger") === idx
      );
      return syncPassengerPrice({ ...prev, categories });
    });
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   try {
  //     const payload = {
  //       ...formData,
  //       classes: formData.classes.map((cls) => ({
  //         ...cls,
  //         price: Number(cls.price),
  //         seats: cls.seats.map((seat) => ({
  //           seatNumber: seat.seatNumber,
  //           isBooked: false,
  //         })),
  //       })),
  //       categories: formData.categories.map((cat) => ({
  //         ...cat,
  //         price: cat.name === "Passenger" ? 0 : Number(cat.price),
  //       })),
  //     };
  //     const token = localStorage.getItem("companyToken"); 
  //     const response = await axios.post("http://localhost:5000/api/add-ferries", payload, {
  //       headers: { 
  //         // "Content-Type": "application/json" ,
  //         Authorization: `Bearer ${token}`,
  //       },
        
  //     });

  //     toast.success("Ferry added successfully!");
  //     setTimeout(() => navigate("/company/ship"), 1500);
  //     console.log(response.data);
  //   } catch (error) {
  //     console.error("Error adding ferry:", error.response?.data || error.message);
  //     toast.error("Error adding ferry");
  //   }
  // };

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    // ✅ Find the Executive class price
    const executiveClass = formData.classes.find(
      (cls) => cls.name === "Executive"
    );
    const executivePrice = executiveClass ? Number(executiveClass.price) : 0;

    const payload = {
      ...formData,
      classes: formData.classes.map((cls) => ({
        ...cls,
        price: Number(cls.price),
        seats: cls.seats.map((seat) => ({
          seatNumber: seat.seatNumber,
          isBooked: false,
        })),
      })),
      categories: formData.categories.map((cat) => ({
        ...cat,
        price: cat.name === "Passenger" ? executivePrice : Number(cat.price),
      })),
    };

    const token = localStorage.getItem("companyToken");
    const response = await axios.post(
      "http://localhost:5000/api/add-ferries",
      payload,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    toast.success("Ferry added successfully!");
    setTimeout(() => navigate("/company/ship"), 1500);
    console.log(response.data);
  } catch (error) {
    console.error("Error adding ferry:", error.response?.data || error.message);
    toast.error("Error adding ferry");
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-2xl p-6 bg-white rounded-3xl shadow-xl border border-gray-200">
         <h2 className="text-3xl font-extrabold mb-10 text-center bg-gradient-to-r from-gray-500 to-gray-800 bg-clip-text text-transparent">Add Ship</h2>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 mb-6">
           
            <div className="grid grid-cols-2 gap-4 items-center">
              <label className="font-semibold text-gray-700">Ferry Name</label>
              <input
                type="text"
                name="name"
                className="w-full px-4 py-2 border border-gray-300 rounded-xl text-gray-700 focus:ring-2 focus:ring-gray-400 outline-none"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            
            <div className="grid grid-cols-2 gap-4 items-center">
              <label className="font-semibold text-gray-700">Ferry Code</label>
              <input
                type="text"
                name="ferryCode"
                className="w-full px-4 py-2 border border-gray-300 rounded-xl text-gray-700 focus:ring-2 focus:ring-gray-400 outline-none"
                value={formData.ferryCode}
                onChange={(e) => setFormData({ ...formData, ferryCode: e.target.value })}
                required
              />
            </div>
          </div>

          
          {formData.classes.map((ferryClass, index) => (
            <div key={index} className="border p-4 mb-4 rounded bg-gray-50">
              
              <div className="grid grid-cols-2 gap-4 mb-2 items-center">
                <label className="font-semibold text-gray-700">Class</label>
                <div>
                  <select
                    name="name"
                    className={`w-full px-4 py-2 border border-gray-300 rounded-xl ${index === 0 ? "bg-gray-100 cursor-not-allowed" : ""}`}
                    value={index === 0 ? "Executive" : ferryClass.name}
                    onChange={(e) => handleChange(e, index, undefined, 'classes')}
                    required
                    disabled={index === 0}
                  >
                    <option value="">Select Class</option>
                    {classOptions
                      .filter((option) => !formData.classes.some((cls, idx) => cls.name === option && idx !== index))
                      .map((className, i) => (
                        <option key={i} value={className}>{className}</option>
                      ))}
                  </select>
                  {index === 0 && (
                    <p className="text-xs text-gray-500 mt-1">Executive class is required.</p>
                  )}
                </div>
              </div>

              
              <div className="grid grid-cols-2 gap-4 mb-2 items-center">
                <label className="font-semibold text-gray-700">Price</label>
                <input
                  type="number"
                  min="0"
                  name="price"
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl"
                  value={ferryClass.price}
                  onChange={(e) => handleChange(e, index, undefined, 'classes')}
                  required
                />
              </div>

              
              {ferryClass.seats.map((seat, seatIndex) => (
                <div key={seatIndex} className="grid grid-cols-2 gap-4 mb-2 items-center ml-4">
                  <label className="font-semibold text-gray-700">Seat Number</label>
                  <input
                    type="text"
                    name="seatNumber"
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl"
                    value={seat.seatNumber}
                    onChange={(e) => handleChange(e, index, seatIndex, 'classes')}
                    required
                  />
                </div>
              ))}

              
              <button type="button" className="mt-2 bg-gray-500 text-white px-4 py-2 rounded" onClick={() => addSeat(index)}>+ Add Seat</button>
            </div>
          ))}

          
          {formData.classes.length < classOptions.length && (
            <button type="button" className="bg-blue-500 text-white px-4 py-2 rounded mb-4" onClick={addClass}>
              + Add Class
            </button>
          )}

          
          {formData.categories.map((category, index) => (
            <div key={index} className="border p-4 mb-4 rounded bg-gray-50">
              
              <div className="grid grid-cols-2 gap-4 mb-2 items-center">
                <label className="font-semibold text-gray-700">Category</label>
                <select
                  name="name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl"
                  value={category.name}
                  onChange={(e) => handleChange(e, index, undefined, 'categories')}
                  required
                  disabled={category.name === "Passenger"}
                >
                  <option value="">Select Category</option>
                  {categoryOptions
                    .filter((option) => !formData.categories.some((cat, idx) => cat.name === option && idx !== index))
                    .map((categoryName, i) => (
                      <option key={i} value={categoryName}>{categoryName}</option>
                    ))}
                </select>
              </div>

             
              <div className="grid grid-cols-2 gap-4 mb-2 items-center">
                <label className="font-semibold text-gray-700">Price</label>
                {category.name === "Passenger" ? (
                  <input
                    type="number"
                    readOnly
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl bg-gray-100 text-gray-600"
                    value={getExecutivePrice(formData.classes)}
                  />
                ) : (
                  <input
                    type="number"
                    min="0"
                    name="price"
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl"
                    value={category.price}
                    onChange={(e) => handleChange(e, index, undefined, 'categories')}
                    required
                  />
                )}
              </div>
            </div>
          ))}

          
          {formData.categories.length < categoryOptions.length && (
            <button type="button" className="bg-blue-500 text-white px-4 py-2 rounded mb-4" onClick={addCategory}>
              + Add Category
            </button>
          )}

          
          <button type="submit" className="w-full mt-2 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-400 hover:to-gray-400 text-white font-bold py-4 rounded-xl shadow-lg transition duration-300 transform hover:scale-105">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddFerryForm;

