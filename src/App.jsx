import './App.css';
import Header from './components/Header';
import Menu from './components/Menu';
import { LeftSidebar, RightSidebar } from './components/Sidebar';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import ChatSupport from './components/ChatSupport';

export default function App() {
  return (
    <div id="container">
      <Header />
      <Menu />
      <div id="main">
        <LeftSidebar />
        <ProductGrid />
        <RightSidebar />
      </div>
      <Footer />
      <ChatSupport />
    </div>
  );
}
