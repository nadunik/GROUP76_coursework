import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-slate-200">
      <div className="container mx-auto p-4 flex flex-col md:flex-row justify-between items-center text-sm">
  
        <div className="mb-2 md:mb-0">
          <h1 className="text-lg font-bold"></h1>
        </div>
        
 
        <div className="flex space-x-4 mb-2 md:mb-0">
          <a href="#home" className="hover:text-blue-500">Home</a>
          <a href="#about" className="hover:text-blue-500">About</a>
          <a href="#services" className="hover:text-blue-500"></a>
          <a href="#contact" className="hover:text-blue-500">Contact</a>
        </div>
        

        <div className="flex space-x-4">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <i className="fab fa-facebook-f"></i>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
            <i className="fab fa-twitter"></i>
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <i className="fab fa-instagram"></i>
          </a>
        </div>
      </div>
      

      <div className="text-center py-2 text-xs bg-gray-300">
        &copy; {new Date().getFullYear()} E-commerce. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
