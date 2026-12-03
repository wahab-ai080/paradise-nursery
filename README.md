# Paradise Nursery Shopping Application

## Project Name
**Paradise Nursery**

## Project Description
Paradise Nursery is a dynamic, front-end e-commerce web application designed to help users browse and purchase a variety of houseplants. The application provides a seamless user experience, allowing customers to explore different plant categories, view detailed plant information, add items to their shopping cart, and manage their cart quantities before checkout.

This project was built using **React** and **Redux Toolkit** for robust state management, along with **React Router** for seamless navigation between pages.

## Features
*   **Landing Page:** An engaging entry point featuring a custom background image, a company description, the company name, and a "Get Started" button that links to the product listing.
*   **Product Listing Page:** 
    *   Displays at least six unique houseplants organized into three categories (Air Purifying, Aromatic, and Low Maintenance).
    *   Each plant card shows a thumbnail, name, description, and price.
    *   Includes an "Add to Cart" button that disables once the item is added.
    *   Features a dynamic header with navigation links and a cart icon displaying the total quantity of items.
*   **Shopping Cart Page:**
    *   Displays all items currently in the cart, including thumbnails, names, and unit prices.
    *   Shows the total quantity of plants and the total cost of all items.
    *   Includes increment (+) and decrement (-) buttons to adjust quantities, which dynamically update the cart totals.
    *   Provides a "Delete" button for each item to remove it from the cart.
    *   Includes a "Continue Shopping" button to return to the product listing and a "Checkout" button (currently showing a "Coming Soon" message).

## Technologies Used
*   **React.js** - For building the interactive user interface.
*   **Redux Toolkit** - For global state management (managing the shopping cart).
*   **React Router DOM** - For client-side routing between the Home, Plants, and Cart pages.
*   **Vite** - As the fast build tool and development server.
*   **CSS** - For styling and responsive layout.
