import React from "react";

function Menu() {
  return (
    <>
      <div name="Menu">
        <div>
          <h1 className="text-4xl text-center mt-8 font-bold">
            Popular Dishes
          </h1>
          <h3 className="text-xl text-center mt-4">
            Foods well-liked by people and described by their name, ingredients,
            preparation method, taste, and how they are eaten
          </h3>
        </div>
        <div className="grid md:grid-cols-3 grid-cols-1 md:mx-20 mx-0">
          <div className="card bg-base-100 w-96 shadow-sm">
            <figure className="px-10 pt-10">
              <img src="/dinner4.png" alt="Shoes" className="rounded-xl" />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title">Mussels Soup</h2>
              <p>
                Mussels are packed with protein, omega-3 fatty acids, vitamins
                (A, B, B12), and minerals (iron, zinc, selenium) that support
                muscle health, heart health, immune function, and skin health
              </p>
              <div className="card-actions">
                <button className="btn  bg-amber-500 text-white rounded-full">
                  Order Now
                </button>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 w-96 shadow-sm">
            <figure className="px-10 pt-10">
              <img src="/dinner5.png" alt="Shoes" className="rounded-xl" />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title">Italian Spaghetti</h2>
              <p>
                Italian Spaghetti offers benefits including a sustainable energy
                source from complex carbohydrates, naturally cholesterol,
                sodium-free, and provides essential nutrients like B vitamins
                and iron
              </p>
              <div className="card-actions">
                <button className="btn  bg-amber-500 text-white rounded-full">
                  Order Now
                </button>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 w-96 shadow-sm">
            <figure className="px-10 pt-10">
              <img src="/dinner6.png" alt="Shoes" className="rounded-xl" />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title">Grilled Fish</h2>
              <p>
                Grilled fish offers health benefits, is a rich source of high
                protein, heart-healthy omega-3 fatty acids, essential vitamins
                and minerals like Vitamin D and B12, calcium, phosphorus,
                iodine, iron, zinc etc
              </p>
              <div className="card-actions">
                <button className="btn  bg-amber-500 text-white rounded-full">
                  Order Now
                </button>
              </div>
            </div>
          </div>

          <div className="card bg-base-100 w-96 shadow-sm">
            <figure className="px-10 pt-10">
              <img src="/dinner2.png" alt="Shoes" className="rounded-xl" />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title">Citrus Cured Salmon</h2>
              <p>
                Smoked salmon is packed with nutrients, vitamins, and omega-3
                fatty acids, all of which will boost your health and lower your
                risk of cancer, heart disease, and cognitive decline
              </p>
              <div className="card-actions">
                <button className="btn  bg-amber-500 text-white rounded-full">
                  Order Now
                </button>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 w-96 shadow-sm">
            <figure className="px-10 pt-10">
              <img src="/dinner3.png" alt="Shoes" className="rounded-xl" />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title">Stuffed Strawberry</h2>
              <p>
                Cheesecake Stuffed Strawberries recipe is fresh strawberries
                stuffed with a cream cheese filling and sprinkled with graham
                crackers We like to make these for an easy dessert after any
                meal
              </p>
              <div className="card-actions">
                <button className="btn  bg-amber-500 text-white rounded-full">
                  Order Now
                </button>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 w-96 shadow-sm">
            <figure className="px-10 pt-10">
              <img src="/breakfast1.png" alt="Shoes" className="rounded-xl" />
            </figure>
            <div className="card-body  items-center text-center">
              <h2 className="card-title">Pan Seared Sea Bass</h2>
              <p>
                Pan-seared sea bass offers a range of health benefits, primarily
                due to its high content of omega-3 fatty acids which support
                heart health, reduce inflammation, and promote brain functio
              </p>
              <div className="card-actions">
                <button className="btn bg-amber-500 text-white rounded-full">
                  Order Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Menu;
