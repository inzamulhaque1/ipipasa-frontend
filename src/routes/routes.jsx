import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import MainLayout from "../layout/MainLayout";
import Error from "../components/Error";
import AllBooks from "../pages/AllBooks/AllBooks";
import BookDetails from "../pages/BookDetails/BookDetails";
import CartSection from "../pages/Cart/CartSection";
import BookmarkPage from "../pages/Bookmark/BookmarkPage";
import LoginPage from "../pages/Auth/LoginPage";
import RegisterPage from "../pages/Auth/RegisterPage";
import SunnahShop from "../pages/SunnahShop/SunnahShop";
import BookServices from "../pages/BookService/BookServices";
import HajjUmrahPage from "../pages/HajjUmrah/HajjUmrahPage";
import BlogPage from "../pages/BlogPage/BlogPage";
import AboutPage from "../pages/About/AboutPage";
import OrderTrackingPage from "../pages/OrderTracking/OrderTrackingPage";
import ContactPage from "../pages/Contact/ContactPage";
import PreOrderPage from "../pages/PreOrder/PreOrderPage";
import AuthorsPage from "../pages/Authors/AuthorsPage";
import Checkout from "../pages/Cart/Checkout";
import MyProfile from "../pages/MyProfile/MyProfile";
import PublishersPage from "../pages/Publishers/PublishersPage";
import TranslatorsPage from "../pages/Translators/TranslatorsPage";
import PopularBooksSection from "../pages/Section/PopularBooksSection";
import TranslatorsBooks from "../pages/Translators/TranslatorsBooks";
import PublishersBook from "../pages/Publishers/PublishersBook";
import AuthorsBooks from "../pages/Authors/AuthorsBooks";
import BlogDetails from "../pages/BlogPage/BlogDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    // errorElement: <Error></Error>,
    children: [
      {
        path: "/",
        element: <Home></Home>,
      },
      {
        path: "all-books",
        element: <AllBooks></AllBooks>,
      },
      {
        path: ":id",
        element: <BookDetails></BookDetails>,
      },
      {
        path: "cart",
        element: <CartSection></CartSection>,
      },
      {
        path: "checkout",
        element: <Checkout></Checkout>,
      },
      {
        path: "bookmark",
        element: <BookmarkPage></BookmarkPage>,
      },
      {
        path: "book-services",
        element: <BookServices></BookServices>,
      },
      {
        path: "sunna-shop",
        element: <SunnahShop></SunnahShop>,
      },
      {
        path: "hajj-umrah",
        element: <HajjUmrahPage></HajjUmrahPage>,
      },
      {
        path: "/blog",
        element: <BlogPage></BlogPage>,
      },
      {
        path: "/about",
        element: <AboutPage></AboutPage>,
      },
      {
        path: "/contact",
        element: <ContactPage></ContactPage>,
      },
      {
        path: "/order",
        element: <OrderTrackingPage></OrderTrackingPage>,
      },
      {
        path: "/pre-order",
        element: <PreOrderPage></PreOrderPage>,
      },
      {
        path: "/authors",
        element: <AuthorsPage></AuthorsPage>,
      },
      {
        path: "/login",
        element: <LoginPage></LoginPage>,
      },
      {
        path: "/register",
        element: <RegisterPage></RegisterPage>,
      },
      {
        path: "/profile",
        element: <MyProfile></MyProfile>,
      },
      {
        path: "/publishers",
        element: <PublishersPage></PublishersPage>,
      },
      {
        path: "/translators",
        element: <TranslatorsPage></TranslatorsPage>,
      },
      {
        path: "/popular-books",
        element: <PopularBooksSection></PopularBooksSection>,
      },
      {
        path: "/translator/:id",
        element: <TranslatorsBooks></TranslatorsBooks>,
      },
      {
        path: "/publisher/:id",
        element: <PublishersBook></PublishersBook>,
      },
      {
        path: "/authors/:id",
        element: <AuthorsBooks></AuthorsBooks>,
      },
      {
        path: "/blog/:id",
        element: <BlogDetails></BlogDetails>,
      },
    ],
  },
]);
