import React, {
    useEffect,
    useState,
    useCallback
} from "react";

import api from "../services/api";

import {
    useNavigate,
    useParams,
    Link
} from "react-router-dom";

function EditCocktail() {

    const { id } = useParams();

    const navigate = useNavigate();
    const [error, setError] = useState("");

    const [cocktail, setCocktail] = useState({
        cocktailId: 0,
        cocktailName: "",
        ingredients: "",
        instructions: "",
        imageUrl: "",
        alcoholicType: "",
        categoryId: 1,
        order: 0
    });

    // Map alcoholic types to representative image URLs (same mapping as Add)
    const typeImages = {
        "Alcoholic": "https://images.unsplash.com/photo-1510627498534-cf7e9002facc?w=800&q=80&auto=format&fit=crop",
        "Non-Alcoholic": "https://images.unsplash.com/photo-1526318472351-c75fcf07060a?w=800&q=80&auto=format&fit=crop",
        "Optional Alcohol": "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80&auto=format&fit=crop"
    };

    const [previewUrl, setPreviewUrl] = useState("");

    const loadCocktail = useCallback(async () => {
        try {
            const result = await api.get(`/cocktails/${id}`);
            setCocktail(result.data);
            setPreviewUrl(result.data?.imageUrl || "");
            setError("");
        } catch (err) {
            setError(err.response?.data?.message || err.message || "Error loading cocktail");
            console.error("Load cocktail error:", err);
        }
    }, [id]);

    useEffect(() => {
        loadCocktail();
    }, [loadCocktail]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "alcoholicType") {
            const mapped = typeImages[value] || "";
            setCocktail({ ...cocktail, alcoholicType: value, imageUrl: mapped });
            setPreviewUrl(mapped);
            return;
        }

        if (name === "imageUrl") {
            setCocktail({ ...cocktail, imageUrl: value });
            setPreviewUrl(value);
            return;
        }

        setCocktail({ ...cocktail, [name]: value });
    };

    const updateCocktail = async (e) => {

        e.preventDefault();

        try {
            await api.put(`/cocktails/${id}`, cocktail);
            navigate("/");
        } catch (err) {
            setError(err.response?.data?.message || err.message || "Error updating cocktail");
            console.error("Update error:", err);
        }
    };

    return (
        <div className="container-fluid py-5" style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-6">
                        <div className="card shadow-lg">
                            <div className="card-header" style={{ backgroundColor: "#1976d2" }}>
                                <h2 className="mb-0 text-white">✏️ Edit Cocktail</h2>
                            </div>
                            <div className="card-body">
                                {error && (
                                    <div className="alert alert-danger alert-dismissible fade show" role="alert">
                                        <strong>Error:</strong> {error}
                                    </div>
                                )}

                                <form onSubmit={updateCocktail}>
                                    {previewUrl && (
                                        <div className="text-center mb-3">
                                            <img src={previewUrl} alt="preview" className="img-fluid rounded" style={{ maxHeight: 200 }} />
                                        </div>
                                    )}
                                    <div className="mb-3">
                                        <label htmlFor="cocktailName" className="form-label">Cocktail Name</label>
                                        <input
                                            type="text"
                                            className="form-control form-control-lg"
                                            id="cocktailName"
                                            name="cocktailName"
                                            value={cocktail.cocktailName}
                                            onChange={handleChange}
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label htmlFor="ingredients" className="form-label">Ingredients</label>
                                        <textarea
                                            className="form-control form-control-lg"
                                            id="ingredients"
                                            name="ingredients"
                                            value={cocktail.ingredients}
                                            onChange={handleChange}
                                            rows="3"
                                        ></textarea>
                                    </div>

                                    <div className="mb-3">
                                        <label htmlFor="instructions" className="form-label">Instructions</label>
                                        <textarea
                                            className="form-control form-control-lg"
                                            id="instructions"
                                            name="instructions"
                                            value={cocktail.instructions}
                                            onChange={handleChange}
                                            rows="3"
                                        ></textarea>
                                    </div>

                                    <div className="mb-3">
                                        <label htmlFor="imageUrl" className="form-label">Image URL</label>
                                        <input
                                            type="url"
                                            className="form-control form-control-lg"
                                            id="imageUrl"
                                            name="imageUrl"
                                            value={cocktail.imageUrl}
                                            onChange={handleChange}
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label htmlFor="alcoholicType" className="form-label">Alcoholic Type</label>
                                        <select
                                            className="form-control form-control-lg"
                                            id="alcoholicType"
                                            name="alcoholicType"
                                            value={cocktail.alcoholicType}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Type</option>
                                            <option value="Alcoholic">Alcoholic</option>
                                            <option value="Non-Alcoholic">Non-Alcoholic</option>
                                            <option value="Optional Alcohol">Optional Alcohol</option>
                                        </select>
                                    </div>

                                    <div className="d-grid gap-2">
                                        <button type="submit" className="btn btn-primary btn-lg">
                                            ✅ Update Cocktail
                                        </button>
                                    </div>
                                </form>

                                <hr className="my-4" />

                                <Link to="/" className="btn btn-secondary w-100">
                                    ⬅️ Back to List
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default EditCocktail;