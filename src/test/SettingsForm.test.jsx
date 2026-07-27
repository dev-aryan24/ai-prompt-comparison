import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import "@testing-library/jest-dom";

import SettingsForm from "../components/SettingsForm";

describe("Settings Form", () => {

    it("Save button starts disabled", () => {
        render(<SettingsForm />);

        expect(
            screen.getByRole("button", { name: /save/i })
        ).toBeDisabled();
    });

    it("shows validation errors", async () => {

        const user = userEvent.setup();

        render(<SettingsForm />);

        await user.type(
            screen.getByLabelText(/full name/i),
            "ab"
        );

        await user.tab();

        expect(
            screen.getByText(/at least 3 characters/i)
        ).toBeInTheDocument();
    });

    it("shows email validation", async () => {

        const user = userEvent.setup();

        render(<SettingsForm />);

        await user.type(
            screen.getByLabelText(/email/i),
            "wrongemail"
        );

        await user.tab();

        expect(
            screen.getByText(/valid email/i)
        ).toBeInTheDocument();
    });

    it("enables Save when form is valid", async () => {

        const user = userEvent.setup();

        render(<SettingsForm />);

        await user.type(
            screen.getByLabelText(/full name/i),
            "Aryan Verma"
        );

        await user.type(
            screen.getByLabelText(/email/i),
            "aryan@test.com"
        );

        expect(
            screen.getByRole("button", { name: /save/i })
        ).toBeEnabled();
    });

});