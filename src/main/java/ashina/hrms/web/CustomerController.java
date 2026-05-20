package ashina.hrms.web;

import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.ArrayList;
import java.util.List;

@Controller
public class CustomerController {

    @GetMapping("/webform1")
    public String showForm(Model model, HttpSession session) {
        model.addAttribute("customer", new Customer());
        model.addAttribute("countries", countries());
        model.addAttribute("customers", customerList(session));
        return "webform1";
    }

    @PostMapping("/webform1/insert")
    public String insert(
            @Valid @ModelAttribute("customer") Customer customer,
            BindingResult result,
            HttpSession session,
            Model model) {

        List<Customer> customers = customerList(session);
        model.addAttribute("countries", countries());
        model.addAttribute("customers", customers);

        if (result.hasErrors()) {
            return "webform1";
        }

        customers.add(customer);
        session.setAttribute("customerList", customers);
        model.addAttribute("customer", new Customer());
        model.addAttribute("customers", customers);
        return "webform1";
    }

    @PostMapping("/webform1/show-details")
    public String showDetails(
            @RequestParam(required = false) String selectedCustomer,
            HttpSession session) {

        if (selectedCustomer == null || selectedCustomer.isBlank()) {
            return "redirect:/webform1";
        }

        String[] parts = selectedCustomer.split("--", 2);
        String selectedId = parts[0];

        Customer found = customerList(session).stream()
                .filter(c -> c.getId().equals(selectedId))
                .findFirst()
                .orElse(null);

        session.setAttribute("selectedCustomer", found);
        return "redirect:/webform2";
    }

    @GetMapping("/webform2")
    public String showCustomerDetails(HttpSession session, Model model) {
        model.addAttribute("customer", session.getAttribute("selectedCustomer"));
        return "webform2";
    }

    @SuppressWarnings("unchecked")
    private List<Customer> customerList(HttpSession session) {
        List<Customer> list = (List<Customer>) session.getAttribute("customerList");
        if (list == null) {
            list = new ArrayList<>();
            session.setAttribute("customerList", list);
        }
        return list;
    }

    private List<String> countries() {
        return List.of(
            "Cyprus", "Turkey", "USA", "United Kingdom", "Germany",
            "France", "Greece", "Italy", "Spain", "Netherlands",
            "Belgium", "Austria", "Switzerland", "Russia", "China",
            "Japan", "Australia", "Canada", "Brazil", "Mexico",
            "India", "South Korea", "Sweden", "Norway", "Denmark",
            "Finland", "Poland", "Romania", "Hungary", "Czech Republic"
        );
    }
}
