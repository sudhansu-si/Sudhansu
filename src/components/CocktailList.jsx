import React, { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";

function CocktailList() {

    const [cocktails, setCocktails] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        loadCocktails();
    }, []);

    const loadCocktails = async () => {
        try {
            const response = await api.get("/cocktails");
            const data = Array.isArray(response.data) ? response.data : [];
            // sort by 'order' field if present
            data.sort((a, b) => (a.order || 0) - (b.order || 0));
            setCocktails(data);
            setError("");
        } catch (err) {
            setError(err.response?.data?.message || err.message || "Error loading cocktails");
            console.error("Load cocktails error:", err);
        }
    };

    const deleteCocktail = async (id) => {

        if(window.confirm("Delete Cocktail?")){
            try {
                await api.delete(`/cocktails/${id}`);
                loadCocktails();
            } catch (err) {
                setError(err.response?.data?.message || err.message || "Error deleting cocktail");
                console.error("Delete error:", err);
            }
        }
    };

    return (
        <div className="container-fluid py-5" style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
            <div className="container">
                <h1 className="mb-4 text-center" style={{ color: "#d32f2f" }}>🍹 Cocktail Hub</h1>

                {error && (
                    <div className="alert alert-danger alert-dismissible fade show" role="alert">
                        <strong>Error:</strong> {error}
                    </div>
                )}

                <div className="mb-4 text-end">
                    <Link to="/add">
                        <button className="btn btn-success btn-lg">
                            <i className="bi bi-plus-circle"></i> Add Cocktail
                        </button>
                    </Link>
                </div>

                {cocktails.length === 0 ? (
                    <div className="alert alert-info text-center">
                        No cocktails found. <Link to="/add">Add one now!</Link>
                    </div>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-hover table-striped">
                            <thead className="table-dark">
                                <tr>
                                        <th>Order</th>
                                <th>ID</th>
                                <th>Image</th>
                                <th>Name</th>
                                <th>Ingredients</th>
                                <th>Alcoholic Type</th>
                                <th className="text-center">Actions</th>
                                    </tr>
                            </thead>
                            <tbody>
                                {cocktails.map(item => (
                                    <tr key={item.cocktailId}>
                                                    <td>{item.order ?? '-'}</td>
                                                    <td><span className="badge bg-info">{item.cocktailId}</span></td>
                                                    <td>
                                                        {item.imageUrl ? (
                                                            <img src={item.imageUrl} alt={item.cocktailName} style={{ width: 60, height: 40, objectFit: 'cover', borderRadius: 6 }} />
                                                        ) : (
                                                            '-'
                                                        )}
                                                    </td>
                                                    <td className="fw-bold">{item.cocktailName}</td>
                                        <td>{item.ingredients}</td>
                                        <td>
                                            <span className="badge bg-warning text-dark">{item.alcoholicType}</span>
                                        </td>
                                        <td className="text-center">
                                            <Link to={`/edit/${item.cocktailId}`}>
                                                <button className="btn btn-sm btn-primary me-2">
                                                    ✏️ Edit
                                                </button>
                                            </Link>
                                            <button
                                                className="btn btn-sm btn-danger"
                                                onClick={() =>
                                                    deleteCocktail(item.cocktailId)
                                                }>
                                                🗑️ Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default CocktailList;