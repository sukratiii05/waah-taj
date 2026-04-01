import React from "react";

const Footer=()=> {
  return (
    <footer className="bg-body-tertiary text-center">
      <div className="container p-4">

        {/* Social Media */}
        <section className="mb-4">
          <a className="btn btn-outline btn-floating m-1" href="#!" role="button">
            <i className="fab fa-facebook-f"></i>
          </a>
          <a className="btn btn-outline btn-floating m-1" href="#!" role="button">
            <i className="fab fa-twitter"></i>
          </a>
          <a className="btn btn-outline btn-floating m-1" href="#!" role="button">
            <i className="fab fa-google"></i>
          </a>
          <a className="btn btn-outline btn-floating m-1" href="#!" role="button">
            <i className="fab fa-instagram"></i>
          </a>
          <a className="btn btn-outline btn-floating m-1" href="#!" role="button">
            <i className="fab fa-linkedin-in"></i>
          </a>
          <a className="btn btn-outline btn-floating m-1" href="#!" role="button">
            <i className="fab fa-github"></i>
          </a>
        </section>

        {/* Newsletter */}
        <section>
          <form>
            <div className="row d-flex justify-content-center">

              <div className="col-auto">
                <p className="pt-2">
                  <strong>Sign up for our newsletter</strong>
                </p>
              </div>

              <div className="col-md-5 col-12">
                <div className="form-outline mb-4">
                  <input type="email" id="emailInput" className="form-control" />
                  <label className="form-label" htmlFor="emailInput">
                    Email address
                  </label>
                </div>
              </div>

              <div className="col-auto">
                <button type="submit" className="btn btn-outline mb-4">
                  Subscribe
                </button>
              </div>

            </div>
          </form>
        </section>

        {/* Text */}
        <section className="mb-4">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt distinctio earum
            repellat quaerat voluptatibus placeat nam.
          </p>
        </section>

        {/* Links */}
        <section>
          <div className="row">

            <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
              <h5 className="text-uppercase">Links</h5>
              <ul className="list-unstyled mb-0">
                <li><a className="text-body" href="#!">Link 1</a></li>
                <li><a className="text-body" href="#!">Link 2</a></li>
                <li><a className="text-body" href="#!">Link 3</a></li>
                <li><a className="text-body" href="#!">Link 4</a></li>
              </ul>
            </div>

            <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
              <h5 className="text-uppercase">Links</h5>
              <ul className="list-unstyled mb-0">
                <li><a className="text-body" href="#!">Link 1</a></li>
                <li><a className="text-body" href="#!">Link 2</a></li>
                <li><a className="text-body" href="#!">Link 3</a></li>
                <li><a className="text-body" href="#!">Link 4</a></li>
              </ul>
            </div>

            <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
              <h5 className="text-uppercase">Links</h5>
              <ul className="list-unstyled mb-0">
                <li><a className="text-body" href="#!">Link 1</a></li>
                <li><a className="text-body" href="#!">Link 2</a></li>
                <li><a className="text-body" href="#!">Link 3</a></li>
                <li><a className="text-body" href="#!">Link 4</a></li>
              </ul>
            </div>

            <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
              <h5 className="text-uppercase">Links</h5>
              <ul className="list-unstyled mb-0">
                <li><a className="text-body" href="#!">Link 1</a></li>
                <li><a className="text-body" href="#!">Link 2</a></li>
                <li><a className="text-body" href="#!">Link 3</a></li>
                <li><a className="text-body" href="#!">Link 4</a></li>
              </ul>
            </div>

          </div>
        </section>

      </div>

      {/* Copyright */}
      <div
        className="p-3"
        style={{ backgroundColor: "rgba(0, 0, 0, 0.05)" }}
      >
        © 2026 Copyright:
        <a className="text-reset fw-bold" href="#">
           2026 The Indian Hotels Company Limited. All Rights Reserved.
        </a>
      </div>
    </footer>
  );
}

export default Footer;