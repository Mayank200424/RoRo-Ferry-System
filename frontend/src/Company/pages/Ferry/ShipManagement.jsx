import { useState, useEffect } from "react";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const ShipManagement = () => {
  const [ferries, setFerries] = useState([]);
  const [deleteId, setDeleteId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedFerry, setSelectedFerry] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const classOptions = ["Executive", "Sleeper", "Business", "Room"];
  const categoryOptions = ["Passenger", "Car", "Bike", "Bus"];
  const itemsPerPage = 2;
  const navigate = useNavigate();

  // const fetchFerries = async () => {
  //   try {
  //     const response = await fetch("http://localhost:5000/api/ferries");
  //     const result = await response.json();
  //     if (response.ok) {
  //       setFerries(result.data);
  //     } else {
  //       console.error("Error:", result.error);
  //     }
  //   } catch (error) {
  //     console.error("Error fetching ferries:", error);
  //   }
  // };

  const getExecutivePrice = (classes = []) => {
    const execClass = classes.find((cls) => cls.name === "Executive");
    return execClass ? Number(execClass.price) || 0 : 0;
  };

  const syncPassengerPrice = (classes = [], categories = []) => {
    const execPrice = getExecutivePrice(classes);
    return categories.map((cat) =>
      cat.name === "Passenger" ? { ...cat, price: execPrice } : cat
    );
  };

  const fetchFerries = async () => {
    try {
      const token = localStorage.getItem("companyToken");
      if (!token) {
        console.error("No token found, please login");
        return;
      }

      const response = await fetch("http://localhost:5000/api/ferries", {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });

      const result = await response.json();
      if (response.ok) {
        setFerries(result.data);
      } else {
        console.error("Error:", result.error || result.message);
      }
    } catch (error) {
      console.error("Error fetching ferries:", error);
    }
  };


  useEffect(() => {
    fetchFerries();
  }, []);

  const [search, setSearch] = useState("");

  const totalPages = Math.max(1, Math.ceil(ferries.length / itemsPerPage));

  const filteredFerries = ferries.filter(ferry =>
    ferry.name?.toLowerCase().includes(search.toLowerCase()) ||
    ferry.ferryCode?.toLowerCase().includes(search.toLowerCase())
  );

  const displayedShips = filteredFerries.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleDelete = async () => {
    if (deleteId) {
      try {
        const response = await fetch(`http://localhost:5000/api/delete-ferries/${deleteId}`, {
          method: "DELETE",
        });
        if (response.ok) {
          setFerries(ferries.filter((ship) => ship._id !== deleteId));
          setDeleteId(null);
        } else {
          console.error("Failed to delete ferry");
        }
      } catch (error) {
        console.error("Error deleting ferry:", error);
      }
    }
  };

  const handleEditClick = async (ferryId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/ferry/${ferryId}`);
      if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
      const result = await response.json();

      if (result?.data) {
        const classes = result.data.classes || [];
        const categories = syncPassengerPrice(classes, result.data.categories || []);
        setSelectedFerry({
          ...result.data,
          classes,
          categories,
        });
        setIsEditing(true);
      } else {
        console.error("Error: Invalid ferry data received.");
      }
    } catch (error) {
      console.error("Error fetching ferry:", error.message);
    }
  };

  const handleAddClass = () => {
    setSelectedFerry((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        classes: [
          ...prev.classes,
          { name: "", price: "", seats: [{ seatNumber: "", isBooked: false }] },
        ],
      };
    });
  };

  const handleRemoveClass = (classIndex) => {
    setSelectedFerry((prev) => {
      if (!prev) return prev;
      const updated = prev.classes.filter((_, idx) => idx !== classIndex);
      return { ...prev, classes: updated };
    });
  };

  const handleAddSeat = (classIndex) => {
    setSelectedFerry((prev) => {
      if (!prev) return prev;
      const updated = [...prev.classes];
      const seats = updated[classIndex]?.seats ? [...updated[classIndex].seats] : [];
      seats.push({ seatNumber: "", isBooked: false });
      updated[classIndex] = { ...updated[classIndex], seats };
      return { ...prev, classes: updated };
    });
  };

  const handleSeatChange = (classIndex, seatIndex, value) => {
    setSelectedFerry((prev) => {
      if (!prev) return prev;
      const updated = [...prev.classes];
      const seats = [...(updated[classIndex]?.seats || [])];
      if (!seats[seatIndex]) return prev;
      seats[seatIndex] = { ...seats[seatIndex], seatNumber: value };
      updated[classIndex] = { ...updated[classIndex], seats };
      return { ...prev, classes: updated };
    });
  };

  const handleClassFieldChange = (classIndex, field, value) => {
    setSelectedFerry((prev) => {
      if (!prev) return prev;
      const updatedClasses = prev.classes.map((cls, idx) =>
        idx === classIndex ? { ...cls, [field]: value } : cls
      );
      const updatedCategories =
        field === "price" || field === "name"
          ? syncPassengerPrice(updatedClasses, prev.categories)
          : prev.categories;
      return { ...prev, classes: updatedClasses, categories: updatedCategories };
    });
  };

  const handleAddCategory = () => {
    setSelectedFerry((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        categories: [...prev.categories, { name: "", price: "" }],
      };
    });
  };

  const handleRemoveCategory = (categoryIndex) => {
    setSelectedFerry((prev) => {
      if (!prev) return prev;
      const updated = prev.categories.filter((_, idx) => idx !== categoryIndex);
      return { ...prev, categories: updated };
    });
  };

  const handleCategoryNameChange = (index, value) => {
    setSelectedFerry((prev) => {
      if (!prev) return prev;
      const updatedCategories = prev.categories.map((cat, idx) =>
        idx === index
          ? {
            ...cat,
            name: value,
            price:
              value === "Passenger"
                ? getExecutivePrice(prev.classes)
                : cat.price,
          }
          : cat
      );
      return {
        ...prev,
        categories:
          value === "Passenger"
            ? syncPassengerPrice(prev.classes, updatedCategories)
            : updatedCategories,
      };
    });
  };

  const handleCategoryPriceChange = (index, value) => {
    setSelectedFerry((prev) => {
      if (!prev) return prev;
      const updatedCategories = prev.categories.map((cat, idx) =>
        idx === index ? { ...cat, price: value } : cat
      );
      return { ...prev, categories: updatedCategories };
    });
  };

  const handleSave = async () => {
    if (!selectedFerry) return;

    const updatedClasses = (selectedFerry.classes || []).map((cls) => ({
      ...cls,
      price: Number(cls.price) || 0,
      seats: (cls.seats || []).map((seat) => ({
        seatNumber: seat.seatNumber,
        isBooked: seat.isBooked ?? false,
      })),
    }));

    const executiveClass = updatedClasses.find((cls) => cls.name === "Executive");

    const updatedCategories = (selectedFerry.categories || []).map((cat) => {
      const computedPrice =
        cat.name === "Passenger"
          ? (executiveClass?.price ?? Number(cat.price)) || 0
          : Number(cat.price) || 0;
      return { ...cat, price: computedPrice };
    });

    const updatedData = {
      name: selectedFerry.name,
      ferryCode: selectedFerry.ferryCode,
      status: selectedFerry.status,
      classes: updatedClasses,
      categories: updatedCategories,
    };

    try {
      const response = await fetch(`http://localhost:5000/api/ferry/${selectedFerry._id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedData),
      });

      if (response.ok) {
        setFerries((prevFerries) =>
          prevFerries.map((f) =>
            f._id === selectedFerry._id ? { ...f, ...selectedFerry } : f
          )
        );
        setIsEditing(false);
        setSelectedFerry(null);
      } else {
        const result = await response.json();
        console.error("Error updating ferry:", result.error);
      }
    } catch (error) {
      console.error("Error updating ferry:", error);
    }
  };


  return (
    <div className="h-screen p-6 bg-gray-100">
      <h2 className="text-4xl font-semibold text-gray-700 text-center mb-6">Ship Management</h2>

      <div className="flex justify-between mb-4">
        <input
          type="text"
          placeholder="Search by Name or Code"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 border rounded w-64"
        />
        <button className="bg-green-500 text-white px-4 py-1 rounded flex items-center" onClick={() => navigate("/company/add-ferry")}>
          <FaPlus className="mr-2" /> Add Ferry
        </button>
      </div>

      <div className="overflow-auto bg-white shadow-lg rounded-lg">
        <table className="w-full border-collapse">
          <thead className="bg-gray-500 text-white">
            <tr>
              <th className="p-4 text-left">No</th>
              <th className="p-4 text-left">Ferry Name</th>
              <th className="p-4 text-left">Ferry Code</th>
              <th className="p-4 text-left">Classes</th>
              <th className="p-4 text-left">Categories</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {displayedShips.map((ship, index) => (
              <tr key={ship._id} className="border-b hover:bg-gray-100 transition">
                <td className="p-4">{(currentPage - 1) * itemsPerPage + index + 1}</td>
                <td className="p-4">{ship.name}</td>
                <td className="p-4">{ship.ferryCode}</td>
                <td className="p-4">
                  <table className="w-full border-collapse border">
                    <thead className="bg-gray-500 text-white">
                      <tr>
                        <th className="border p-2">Class</th>
                        <th className="border p-2">Price</th>
                        <th className="border p-2">Seats</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ship.classes.map((cls) => (
                        <tr key={cls._id}>
                          <td className="border p-2">{cls.name}</td>
                          <td className="border p-2">₹{cls.price}</td>
                          <td className="border p-2">{cls.seats.length}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </td>
                <td className="p-4">
                  <table className="w-full border-collapse border">
                    <thead className="bg-gray-500 text-white">
                      <tr>
                        <th className="border p-2">Category</th>
                        <th className="border p-2">Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ship.categories.map((cat) => (
                        <tr key={cat._id}>
                          <td className="border p-2">{cat.name}</td>
                          <td className="border p-2">₹{cat.price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </td>
                <td className="p-4 text-center">
                  <button className="text-blue-500 hover:text-blue-700" onClick={() => handleEditClick(ship._id)}>
                    <FaEdit size={20} />
                  </button>
                  <button className="text-red-500 hover:text-red-700 ml-2" onClick={() => setDeleteId(ship._id)}>
                    <FaTrash size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-center items-center gap-3 mt-6">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`px-4 py-2 rounded-lg ${currentPage === 1 ? "bg-gray-300 cursor-not-allowed" : "bg-blue-500 text-white hover:bg-blue-600"}`}
        >
          Prev
        </button>
        <span className="text-gray-700 text-lg font-semibold">Page {currentPage} of {totalPages}</span>
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`px-4 py-2 rounded-lg ${currentPage === totalPages ? "bg-gray-300 cursor-not-allowed" : "bg-blue-500 text-white hover:bg-blue-600"}`}
        >
          Next
        </button>
      </div>


      {isEditing && selectedFerry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 backdrop-blur-sm">
          <div className="bg-white p-5 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto border border-gray-200">
            <h3 className="text-xl font-bold text-center text-gray-800 mb-6">Edit Ferry</h3>


            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-md font-semibold text-gray-700 mb-2">Ferry Name</label>
                <input
                  type="text"
                  value={selectedFerry.name}
                  onChange={(e) =>
                    setSelectedFerry((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="mt-1 w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                />
              </div>
              <div>
                <label className="text-md font-semibold text-gray-700 mb-2">Ferry Code</label>
                <input
                  type="text"
                  value={selectedFerry.ferryCode}
                  onChange={(e) =>
                    setSelectedFerry((prev) => ({ ...prev, ferryCode: e.target.value }))
                  }
                  className="mt-1 w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                />
              </div>
            </div>


            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-md font-semibold text-gray-700">Classes</h4>
                <button
                  className="text-sm bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600"
                  onClick={handleAddClass}
                  type="button"
                >
                  + Add Class
                </button>
              </div>
              {(selectedFerry.classes || []).length === 0 && (
                <p className="text-sm text-gray-500 mb-2">No classes added yet.</p>
              )}
              {(selectedFerry.classes || []).map((cls, index) => (
                <div key={index} className="border rounded-lg p-3 mb-3 bg-gray-50">
                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <select
                      value={cls.name}
                      onChange={(e) => handleClassFieldChange(index, "name", e.target.value)}
                      className="px-3 py-2 border rounded-lg text-sm"
                    >
                      <option value="">Select Class</option>
                      {classOptions
                        .filter(
                          (option) =>
                            option === cls.name ||
                            !selectedFerry.classes.some(
                              (existing, idx) => existing.name === option && idx !== index
                            )
                        )
                        .map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                    </select>
                    <input
                      type="number"
                      value={cls.price}
                      onChange={(e) => handleClassFieldChange(index, "price", e.target.value)}
                      className="px-3 py-2 border rounded-lg text-sm"
                      placeholder="Price"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-600 mb-2">Seats</p>
                    {(cls.seats || []).map((seat, seatIndex) => (
                      <div key={seatIndex} className="grid grid-cols-2 gap-4 mb-2">
                        <input
                          type="text"
                          value={seat.seatNumber}
                          onChange={(e) => handleSeatChange(index, seatIndex, e.target.value)}
                          className="px-3 py-2 border rounded-lg text-sm col-span-2"
                          placeholder="Seat Number"
                        />
                      </div>
                    ))}
                    <button
                      className="text-xs bg-gray-200 text-gray-700 px-3 py-1 rounded hover:bg-gray-300"
                      onClick={() => handleAddSeat(index)}
                      type="button"
                    >
                      + Add Seat
                    </button>
                  </div>
                  {selectedFerry.classes.length > 1 && (
                    <button
                      className="mt-3 text-xs text-red-600 hover:underline"
                      onClick={() => handleRemoveClass(index)}
                      type="button"
                    >
                      Remove Class
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-md font-semibold text-gray-700">Categories</h4>
                <button
                  className="text-sm bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600"
                  onClick={handleAddCategory}
                  type="button"
                >
                  + Add Category
                </button>
              </div>
              {(selectedFerry.categories || []).length === 0 && (
                <p className="text-sm text-gray-500 mb-2">No categories added yet.</p>
              )}
              {(selectedFerry.categories || []).map((cat, index) => (
                <div key={index} className="grid grid-cols-2 gap-4 mb-3">
                  <select
                    value={cat.name}
                    onChange={(e) => handleCategoryNameChange(index, e.target.value)}
                    className="px-3 py-2 border rounded-lg text-sm"
                  >
                    <option value="">Select Category</option>
                    {categoryOptions
                      .filter(
                        (option) =>
                          option === cat.name ||
                          !selectedFerry.categories.some(
                            (existing, idx) => existing.name === option && idx !== index
                          )
                      )
                      .map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                  </select>
                  {cat.name === "Passenger" ? (
                    <input
                      type="number"
                      value={getExecutivePrice(selectedFerry.classes)}
                      readOnly
                      className="px-3 py-2 border rounded-lg text-sm bg-gray-100 text-gray-600"
                    />
                  ) : (
                    <input
                      type="number"
                      value={cat.price}
                      onChange={(e) => handleCategoryPriceChange(index, e.target.value)}
                      className="px-3 py-2 border rounded-lg text-sm"
                      placeholder="Price"
                    />
                  )}
                  {selectedFerry.categories.length > 1 && (
                    <button
                      className="text-xs text-red-600 hover:underline col-span-2 text-left"
                      onClick={() => handleRemoveCategory(index)}
                      type="button"
                    >
                      Remove Category
                    </button>
                  )}
                </div>
              ))}
            </div>


            <div className="flex justify-end gap-3 mt-6">
              <button
                className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </button>
              <button
                className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700"
                onClick={handleSave}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteId && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50">
          <div className="bg-white p-6 rounded-xl text-center w-96 shadow-lg">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Delete Ferry</h3>
            <p className="text-gray-600 mb-6">Are you sure you want to delete this ferry?</p>
            <div className="flex justify-center gap-4">
              <button
                onClick={handleDelete}
                className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700"
              >
                Yes
              </button>
              <button
                onClick={() => setDeleteId(null)}
                className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700"
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShipManagement;
