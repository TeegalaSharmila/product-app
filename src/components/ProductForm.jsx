import { useState, useEffect } from "react";

export default function ProductForm({ product, onAdd, onUpdate, onCancel }) {
    const [form, setForm] = useState({
        id: null,
        name: "",
        price: "",
        category: "",
        stock: "",
        description: ""
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        setForm({
            id: product.id ?? null,
            name: product.name || "",
            price: product.price || "",
            category: product.category || "",
            stock: product.stock || "",
            description: product.description || ""
        });
        setErrors({});
    }, [product]);

    const validate = () => {
        const e = {};
        if (!form.name) e.name = "Name required";
        if (!form.price) e.price = "Price required";
        if (!form.category) e.category = "Category required";
        return e;
    };

    const submit = () => {
        const e = validate();
        if (Object.keys(e).length) {
            setErrors(e);
            return;
        }

        if (product.id) {
            onUpdate(form);
        } else {
            onAdd({ ...form, id: Date.now() });
        }

        onCancel(); // ✅ close form after save
    };

    return (
        <div className="form">
            <h3>{product.id ? "Edit Product" : "Add Product"}</h3>

            <input
                placeholder="Name"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
            />
            {errors.name && <span>{errors.name}</span>}

            <input
                type="number"
                placeholder="Price"
                value={form.price}
                onChange={e => setForm({ ...form, price: e.target.value })}
            />
            {errors.price && <span>{errors.price}</span>}

            <input
                placeholder="Category"
                value={form.category}
                onChange={e => setForm({ ...form, category: e.target.value })}
            />
            {errors.category && <span>{errors.category}</span>}

            <input
                type="number"
                placeholder="Stock"
                value={form.stock}
                onChange={e => setForm({ ...form, stock: e.target.value })}
            />

            <textarea
                placeholder="Description"
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
            />

            <div className="form-actions">
                <button onClick={submit}>Save</button>
                <button onClick={onCancel}>Cancel</button>
            </div>
        </div>
    );
}
