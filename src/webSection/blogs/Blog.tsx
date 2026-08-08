import "./Blog.css";
import { blogs } from "../../masters/blogData";
import { FaArrowRight } from "react-icons/fa";

const Blog = () => {
  return (
    <section className="blog-section" id="blog">
      <div className="container">
        <div className="blog-header">
          <div className="blogHeading">
            <span className="sectionBadge">My Blog</span>

            <h2>Latest Articles & <span>Insights</span></h2>

            <p>
              Sharing my experience, frontend knowledge and development journey.
            </p>
          </div>

          <button className="view-blog-btn">
            View All Blogs
            <FaArrowRight />
          </button>
        </div>

        <div className="blog-grid">
          {blogs.map((blog) => (
            <div className="blog-card" key={blog.title}>
              <div className="blog-image">
                <img src={blog.image} alt={blog.title} />
              </div>

              <div className="blog-content">
                <span className="category">{blog.category}</span>

                <h3>{blog.title}</h3>

                <p>{blog.description}</p>

                <div className="blog-footer">
                  <span>{blog.date}</span>

                  <a>
                    Read More <FaArrowRight />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
