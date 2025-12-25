function App() {
  return (
    <main className="min-h-screen bg-base-200">
      <div className="drawer">
        <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
        <div className="drawer-content flex flex-col">
          {/* Navbar */}
          <div className="navbar bg-base-100 shadow-sm fixed top-0 left-0 right-0 z-40">
            <div className="flex-1 max-w-6xl mx-auto w-full">
              <a className="btn btn-ghost text-xl">daisyUI</a>
            </div>
            <div className="flex-none flex items-center gap-2 max-w-6xl mx-auto w-full justify-end">
              <ul className="menu menu-horizontal px-1">
                <li><a>Link</a></li>
                <li>
                  <details>
                    <summary>Parent</summary>
                    <ul className="bg-base-100 rounded-t-none p-2">
                      <li><a>Link 1</a></li>
                      <li><a>Link 2</a></li>
                    </ul>
                  </details>
                </li>
              </ul>
              <label htmlFor="my-drawer-2" className="btn btn-primary drawer-button">
                Open Menu
              </label>
            </div>
          </div>

          {/* Main Content */}
          <div className="p-8 pt-28 space-y-8">
            {/* KPI Stats */}
            <div className="grid gap-4 md:grid-cols-3">
              <div className="stat bg-base-100 shadow">
                <div className="stat-title">Revenue</div>
                <div className="stat-value text-primary">$128k</div>
                <div className="stat-desc">↗︎ 12% vs last month</div>
              </div>
              <div className="stat bg-base-100 shadow">
                <div className="stat-title">Orders</div>
                <div className="stat-value">842</div>
                <div className="stat-desc">↗︎ 8% vs last week</div>
              </div>
              <div className="stat bg-base-100 shadow">
                <div className="stat-title">Bounce Rate</div>
                <div className="stat-value text-secondary">32%</div>
                <div className="stat-desc">↘︎ 3% vs last week</div>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {/* Card 1 */}
              <div className="card bg-base-100 shadow-xl">
                <figure><img src="https://images.unsplash.com/photo-1494618666642-6f0ee7165a30?q=80&w=500&auto=format&fit=crop" alt="Card image" /></figure>
                <div className="card-body">
                  <h2 className="card-title">Product 1</h2>
                  <p>High-quality product with great features.</p>
                  <div className="card-actions justify-end">
                    <button className="btn btn-primary">Buy Now</button>
                  </div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="card bg-base-100 shadow-xl">
                <figure><img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=500&auto=format&fit=crop" alt="Card image" /></figure>
                <div className="card-body">
                  <h2 className="card-title">Product 2</h2>
                  <p>Premium collection with exclusive designs.</p>
                  <div className="card-actions justify-end">
                    <button className="btn btn-primary">Buy Now</button>
                  </div>
                </div>
              </div>

              {/* Card 3 */}
              <div className="card bg-base-100 shadow-xl">
                <figure><img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=500&auto=format&fit=crop" alt="Card image" /></figure>
                <div className="card-body">
                  <h2 className="card-title">Product 3</h2>
                  <p>Latest innovation in the market today.</p>
                  <div className="card-actions justify-end">
                    <button className="btn btn-primary">Buy Now</button>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid gap-6 lg:grid-cols-[340px,1fr]">
              <div className="mockup-phone border-[#ff8938] shadow-lg">
                <div className="mockup-phone-camera"></div>
                <div className="mockup-phone-display">
                  <img alt="wallpaper" src="https://img.daisyui.com/images/stock/453966.webp" />
                </div>
              </div>

              <ul className="list bg-base-100 rounded-box shadow-md">
                <li className="p-4 pb-2 text-xs opacity-60 tracking-wide">Most played songs this week</li>

                <li className="list-row">
                  <div><img className="size-10 rounded-box" src="https://img.daisyui.com/images/profile/demo/1@94.webp" /></div>
                  <div>
                    <div>Dio Lupa</div>
                    <div className="text-xs uppercase font-semibold opacity-60">Remaining Reason</div>
                  </div>
                  <p className="list-col-wrap text-xs">
                    "Remaining Reason" became an instant hit, praised for its haunting sound and emotional depth. A viral performance brought it widespread recognition, making it one of Dio Lupa’s most iconic tracks.
                  </p>
                  <button className="btn btn-square btn-ghost">
                    <svg className="size-[1.2em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g stroke-linejoin="round" stroke-linecap="round" stroke-width="2" fill="none" stroke="currentColor"><path d="M6 3L20 12 6 21 6 3z"></path></g></svg>
                  </button>
                  <button className="btn btn-square btn-ghost">
                    <svg className="size-[1.2em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g stroke-linejoin="round" stroke-linecap="round" stroke-width="2" fill="none" stroke="currentColor"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></g></svg>
                  </button>
                </li>

                <li className="list-row">
                  <div><img className="size-10 rounded-box" src="https://img.daisyui.com/images/profile/demo/4@94.webp" /></div>
                  <div>
                    <div>Ellie Beilish</div>
                    <div className="text-xs uppercase font-semibold opacity-60">Bears of a fever</div>
                  </div>
                  <p className="list-col-wrap text-xs">
                    "Bears of a Fever" captivated audiences with its intense energy and mysterious lyrics. Its popularity skyrocketed after fans shared it widely online, earning Ellie critical acclaim.
                  </p>
                  <button className="btn btn-square btn-ghost">
                    <svg className="size-[1.2em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g stroke-linejoin="round" stroke-linecap="round" stroke-width="2" fill="none" stroke="currentColor"><path d="M6 3L20 12 6 21 6 3z"></path></g></svg>
                  </button>
                  <button className="btn btn-square btn-ghost">
                    <svg className="size-[1.2em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g stroke-linejoin="round" stroke-linecap="round" stroke-width="2" fill="none" stroke="currentColor"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></g></svg>
                  </button>
                </li>

                <li className="list-row">
                  <div><img className="size-10 rounded-box" src="https://img.daisyui.com/images/profile/demo/3@94.webp" /></div>
                  <div>
                    <div>Sabrino Gardener</div>
                    <div className="text-xs uppercase font-semibold opacity-60">Cappuccino</div>
                  </div>
                  <p className="list-col-wrap text-xs">
                    "Cappuccino" quickly gained attention for its smooth melody and relatable themes. The song’s success propelled Sabrino into the spotlight, solidifying their status as a rising star.
                  </p>
                  <button className="btn btn-square btn-ghost">
                    <svg className="size-[1.2em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g stroke-linejoin="round" stroke-linecap="round" stroke-width="2" fill="none" stroke="currentColor"><path d="M6 3L20 12 6 21 6 3z"></path></g></svg>
                  </button>
                  <button className="btn btn-square btn-ghost">
                    <svg className="size-[1.2em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g stroke-linejoin="round" stroke-linecap="round" stroke-width="2" fill="none" stroke="currentColor"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></g></svg>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="drawer-side">
          <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>
          <ul className="menu p-4 w-80 min-h-full bg-base-100 text-base-content">
            <li><a>Dashboard</a></li>
            <li>
              <details open>
                <summary>Products</summary>
                <ul>
                  <li><a>Books</a></li>
                  <li><a>Pens</a></li>
                  <li><a>Phones</a></li>
                  <li><a>PCs</a></li>
                </ul>
              </details>
            </li>
            <li><a>Settings</a></li>
          </ul>
        </aside>
      </div>
    </main>
  )
}

export default App
