import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ContactForm } from "@/routes/index";

describe("Contact form submission", () => {
  it("does not open WhatsApp or clear the unsent enquiry", () => {
    const open = vi.spyOn(window, "open").mockImplementation(() => null);
    const onServiceChange = vi.fn();
    render(<ContactForm service="Other / not sure yet" onServiceChange={onServiceChange} />);
    fireEvent.change(screen.getByRole("textbox", { name: /Full Name/ }), { target: { value: "Ada Obi" } });
    fireEvent.change(screen.getByRole("textbox", { name: /Email Address/ }), { target: { value: "ada@example.com" } });
    fireEvent.change(screen.getByRole("textbox", { name: /Business Name/ }), { target: { value: "Ada Jewels" } });
    fireEvent.change(screen.getByRole("textbox", { name: /Project Description/ }), { target: { value: "I need a new jewelry store." } });
    fireEvent.click(screen.getByRole("button", { name: /Submit Message/ }));
    expect(open).not.toHaveBeenCalled();
    expect(onServiceChange).not.toHaveBeenCalled();
    expect(screen.getByRole("textbox", { name: /Project Description/ })).toHaveValue("I need a new jewelry store.");
    open.mockRestore();
  });
});