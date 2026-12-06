import { useState, useEffect } from "react";
import axios from "axios";
import {
  PlusCircle,
  Search,
  Edit,
  Trash2,
  X,
  BookOpen,
} from "lucide-react";

import "./App.css";

const API_URL = "http://localhost:5000/blogs";

function App() {
  // State variables
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    content: "",
    image: "",
    video: "",
    author: "",
  });

  // Count words in blog content
  const wordCount = form.content.trim()
    ? form.content.trim().split(/\s+/).length
    : 0;

  // READ - Fetch all blogs
  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(API_URL);
      setBlogs(response.data);
    } catch {
      setError(
        "Unable to load blogs. Please make sure JSON Server is running."
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch blogs when application starts
 useEffect(() => {
  const loadBlogs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(API_URL);
      setBlogs(response.data);
    } catch {
      setError(
        "Unable to load blogs. Please make sure JSON Server is running."
      );
    } finally {
      setLoading(false);
    }
  };

  loadBlogs();
}, []);

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  // CREATE and UPDATE blog
  const handleSubmit = async (event) => {
    event.preventDefault();

    // Validation
    if (!form.title.trim() || !form.content.trim()) {
      alert("Please enter the blog title and content.");
      return;
    }

    if (wordCount > 1000) {
      alert("Blog content cannot exceed 1000 words.");
      return;
    }

    try {
      setError("");

      if (editingId !== null) {
        // UPDATE
        await axios.put(
          `${API_URL}/${editingId}`,
          form
        );

        alert("Blog updated successfully!");
      } else {
        // CREATE
        await axios.post(API_URL, form);

        alert("Blog added successfully!");
      }

      resetForm();
      fetchBlogs();
    } catch {
      setError(
        "Unable to save the blog. Please check if JSON Server is running."
      );
    }
  };

  // DELETE blog
  const deleteBlog = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      setError("");

      await axios.delete(`${API_URL}/${id}`);

      setBlogs((previousBlogs) =>
        previousBlogs.filter((blog) => blog.id !== id)
      );

      alert("Blog deleted successfully!");
    } catch {
      setError("Unable to delete the blog. Please try again.");
    }
  };

  // EDIT blog
  const editBlog = (blog) => {
    setEditingId(blog.id);

    setForm({
      title: blog.title || "",
      content: blog.content || "",
      image: blog.image || "",
      video: blog.video || "",
      author: blog.author || "",
    });

    // Scroll to the form
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Reset form
  const resetForm = () => {
    setEditingId(null);

    setForm({
      title: "",
      content: "",
      image: "",
      video: "",
      author: "",
    });
  };

  // SEARCH blogs
  const filteredBlogs = blogs.filter((blog) => {
    const keyword = search.toLowerCase();

    return (
      (blog.title || "").toLowerCase().includes(keyword) ||
      (blog.content || "").toLowerCase().includes(keyword) ||
      (blog.author || "").toLowerCase().includes(keyword)
    );
  });

  // Convert YouTube URL to embed URL
  const getVideoEmbed = (url) => {
    if (!url) return null;

    try {
      const parsedUrl = new URL(url);
      let videoId = null;

      if (parsedUrl.hostname === "youtu.be") {
        videoId = parsedUrl.pathname.slice(1);
      } else if (
        parsedUrl.hostname.includes("youtube.com")
      ) {
        videoId =
          parsedUrl.searchParams.get("v") ||
          parsedUrl.pathname.split("/embed/")[1];
      }

      return videoId
        ? `https://www.youtube.com/embed/${videoId}`
        : null;
    } catch {
      return null;
    }
  };

  return (
    <div className="app">

      {/* HEADER */}
      <header className="header">
        <h1>
          <BookOpen />
          My Blog Application
        </h1>
        <p>Create, manage and share your blogs</p>
      </header>

      <main className="container">

        {/* ADD / EDIT BLOG FORM */}
        <section className="form-card">
          <h2>
            <PlusCircle size={22} />
            {editingId !== null
              ? "Edit Blog"
              : "Add New Blog"}
          </h2>

          <form onSubmit={handleSubmit}>

            <label>Blog Title</label>
            <input
              type="text"
              name="title"
              placeholder="Enter blog title"
              value={form.title}
              onChange={handleChange}
              required
            />

            <label>Author Name</label>
            <input
              type="text"
              name="author"
              placeholder="Enter author name"
              value={form.author}
              onChange={handleChange}
            />

            <label>Blog Content</label>
            <textarea
              name="content"
              placeholder="Write your blog here..."
              value={form.content}
              onChange={handleChange}
              required
            />

            <div className="word-count">
              {wordCount} / 1000 words
            </div>

            {wordCount > 1000 && (
              <p className="error-text">
                Maximum 1000 words allowed!
              </p>
            )}

            <label>Image URL (Optional)</label>
            <input
              type="url"
              name="image"
              placeholder="Paste image URL"
              value={form.image}
              onChange={handleChange}
            />

            <label>Video URL (Optional)</label>
            <input
              type="url"
              name="video"
              placeholder="Paste YouTube or video URL"
              value={form.video}
              onChange={handleChange}
            />

            <div className="form-buttons">
              <button
                type="submit"
                className="submit-btn"
                disabled={wordCount > 1000}
              >
                {editingId !== null
                  ? "Update Blog"
                  : "Add Blog"}
              </button>

              {editingId !== null && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={resetForm}
                >
                  <X size={17} />
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {/* BLOG LIST SECTION */}
        <section className="blogs-section">

          <div className="blog-heading">
            <h2>All Blog Posts ({blogs.length})</h2>

            <div className="search-box">
              <Search size={19} />
              <input
                type="text"
                placeholder="Search blogs..."
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
              />
            </div>
          </div>

          {/* ERROR MESSAGE */}
          {error && (
            <div className="error-banner">
              <p>{error}</p>
              <button onClick={fetchBlogs}>
                Try Again
              </button>
            </div>
          )}

          {/* LOADING */}
          {loading ? (
            <div className="message">
              <div className="loader"></div>
              <p>Loading blogs...</p>
            </div>
          ) : !error && filteredBlogs.length === 0 ? (
            /* NO BLOG MESSAGE */
            <div className="message">
              <BookOpen size={40} />

              <h3>
                {blogs.length === 0
                  ? "No blogs available"
                  : "No matching blogs found"}
              </h3>

              <p>
                {blogs.length === 0
                  ? "Add your first blog to get started."
                  : "Try searching with another keyword."}
              </p>
            </div>
          ) : (
            /* DISPLAY BLOGS */
            !error && (
              <div className="blog-grid">

                {filteredBlogs.map((blog) => {
                  const videoEmbed = getVideoEmbed(
                    blog.video
                  );

                  return (
                    <div
                      className="blog-card"
                      key={blog.id}
                    >

                      {/* IMAGE */}
                      {blog.image && (
                        <img
                          src={blog.image}
                          alt={blog.title}
                          className="blog-image"
                          onError={(event) => {
                            event.currentTarget.style.display =
                              "none";
                          }}
                        />
                      )}

                      <div className="blog-content">

                        <h3>{blog.title}</h3>

                        <p className="author">
                          By {blog.author || "Anonymous"}
                        </p>

                        <p className="description">
                          {blog.content}
                        </p>

                        {/* VIDEO */}
                        {blog.video &&
                          (videoEmbed ? (
                            <iframe
                              className="blog-video"
                              src={videoEmbed}
                              title={blog.title}
                              allowFullScreen
                            />
                          ) : (
                            <video
                              className="blog-video"
                              src={blog.video}
                              controls
                            />
                          ))}

                        {/* BUTTONS */}
                        <div className="blog-actions">

                          <button
                            className="edit-btn"
                            onClick={() =>
                              editBlog(blog)
                            }
                          >
                            <Edit size={16} />
                            Edit
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() =>
                              deleteBlog(blog.id)
                            }
                          >
                            <Trash2 size={16} />
                            Delete
                          </button>

                        </div>
                      </div>
                    </div>
                  );
                })}

              </div>
            )
          )}

        </section>
      </main>
    </div>
  );
}

export default App;