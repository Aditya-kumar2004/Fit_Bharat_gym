import { Facebook, Instagram, Youtube, MapPin, Phone, Mail } from "lucide-react";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

const Footer = () => {
  return (/*#__PURE__*/
    _jsx("footer", { className: "bg-card border-t border-border", children: /*#__PURE__*/
      _jsxs("div", { className: "container mx-auto px-4 py-16", children: [/*#__PURE__*/
        _jsxs("div", { className: "grid md:grid-cols-2 lg:grid-cols-4 gap-12", children: [/*#__PURE__*/

          _jsxs("div", { children: [/*#__PURE__*/
            _jsxs("div", { className: "flex items-center gap-3 mb-6", children: [/*#__PURE__*/
              _jsx("img", { src: "/logo.png", alt: "Fit Bharat Logo", className: "w-12 h-12 rounded-lg object-contain" }), /*#__PURE__*/
              _jsxs("span", { className: "font-display text-2xl tracking-wider", children: ["FIT ", /*#__PURE__*/
                _jsx("span", { className: "text-primary", children: "BHARAT" })] }
              )] }
            ), /*#__PURE__*/
            _jsx("p", { className: "text-muted-foreground text-sm leading-relaxed mb-6", children: "Ranchi's premier fitness destination. Transform your body and mind with our expert trainers and world-class equipment." }


            ), /*#__PURE__*/
            _jsxs("div", { className: "flex gap-4", children: [/*#__PURE__*/
              _jsx("a", {
                href: "#",
                className: "w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors", children: /*#__PURE__*/

                _jsx(Facebook, { className: "w-5 h-5" }) }
              ), /*#__PURE__*/
              _jsx("a", {
                href: "https://www.instagram.com/fit_bharat_gym/?hl=en",
                target: "_blank",
                rel: "noopener noreferrer",
                className: "w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors", children: /*#__PURE__*/

                _jsx(Instagram, { className: "w-5 h-5" }) }
              ), /*#__PURE__*/
              _jsx("a", {
                href: "#",
                className: "w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors", children: /*#__PURE__*/

                _jsx(Youtube, { className: "w-5 h-5" }) }
              )] }
            )] }
          ), /*#__PURE__*/


          _jsxs("div", { children: [/*#__PURE__*/
            _jsx("h4", { className: "font-display text-xl tracking-wide mb-6", children: "QUICK LINKS" }), /*#__PURE__*/
            _jsx("ul", { className: "space-y-3", children:
              ["Home", "About Us", "Programs", "Trainers", "Gallery", "Contact"].map((link) => /*#__PURE__*/
              _jsx("li", { children: /*#__PURE__*/
                _jsx("a", {
                  href: `#${link.toLowerCase().replace(" ", "")}`,
                  className: "text-muted-foreground hover:text-primary transition-colors text-sm", children:

                  link }
                ) }, link
              )
              ) }
            )] }
          ), /*#__PURE__*/


          _jsxs("div", { children: [/*#__PURE__*/
            _jsx("h4", { className: "font-display text-xl tracking-wide mb-6", children: "PROGRAMS" }), /*#__PURE__*/
            _jsx("ul", { className: "space-y-3", children:
              [
              "Strength Training",
              "Weight Loss",
              "Functional Fitness",
              "Personal Training",
              "Group Classes",
              "Nutrition Coaching"].
              map((program) => /*#__PURE__*/
              _jsx("li", { children: /*#__PURE__*/
                _jsx("a", {
                  href: "#programs",
                  className: "text-muted-foreground hover:text-primary transition-colors text-sm", children:

                  program }
                ) }, program
              )
              ) }
            )] }
          ), /*#__PURE__*/


          _jsxs("div", { children: [/*#__PURE__*/
            _jsx("h4", { className: "font-display text-xl tracking-wide mb-6", children: "CONTACT" }), /*#__PURE__*/
            _jsxs("ul", { className: "space-y-4", children: [/*#__PURE__*/
              _jsxs("li", { className: "flex items-start gap-3", children: [/*#__PURE__*/
                _jsx(MapPin, { className: "w-5 h-5 text-primary mt-0.5" }), /*#__PURE__*/
                _jsxs("span", { className: "text-muted-foreground text-sm", children: ["Main Road, Ranchi", /*#__PURE__*/
                  _jsx("br", {}), "Jharkhand 834001"] }

                )] }
              ), /*#__PURE__*/
              _jsxs("li", { className: "flex items-center gap-3", children: [/*#__PURE__*/
                _jsx(Phone, { className: "w-5 h-5 text-primary" }), /*#__PURE__*/
                _jsx("a", { href: "tel:+919876543210", className: "text-muted-foreground hover:text-primary text-sm", children: "+91 98765 43210" }

                )] }
              ), /*#__PURE__*/
              _jsxs("li", { className: "flex items-center gap-3", children: [/*#__PURE__*/
                _jsx(Mail, { className: "w-5 h-5 text-primary" }), /*#__PURE__*/
                _jsx("a", { href: "mailto:info@fitbharatgym.com", className: "text-muted-foreground hover:text-primary text-sm", children: "info@fitbharatgym.com" }

                )] }
              )] }
            )] }
          )] }
        ), /*#__PURE__*/


        _jsxs("div", { className: "border-t border-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4", children: [/*#__PURE__*/
          _jsx("p", { className: "text-muted-foreground text-sm", children: "\xA9 2024 Fit Bharat Gym. All rights reserved." }

          ), /*#__PURE__*/
          _jsxs("div", { className: "flex gap-6", children: [/*#__PURE__*/
            _jsx("a", { href: "#", className: "text-muted-foreground hover:text-primary text-sm transition-colors", children: "Privacy Policy" }

            ), /*#__PURE__*/
            _jsx("a", { href: "#", className: "text-muted-foreground hover:text-primary text-sm transition-colors", children: "Terms of Service" }

            )] }
          )] }
        )] }
      ) }
    ));

};

export default Footer;