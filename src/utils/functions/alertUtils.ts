import { appColors } from "src/providers/AntdProv/AntdProv";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export const appSwal = withReactContent(
	Swal.mixin({
		confirmButtonColor: appColors.primaryColor,
	}),
);

export async function swalApiSuccessAuto(message?: string) {
	await appSwal.fire({
		title: "SUCCESS",
		text: message || "Operation finished ✅✅✅",
		icon: "success",
		timerProgressBar: true,
		timer: 5500,
	});
}

export async function swalApiError(message?: string) {
	await appSwal.fire({
		title: "FAILED",
		text:
			message ||
			"Oops! Something went wrong. Please check your internet connection and try again.",
		icon: "warning",
	});
}
export async function swalInfo(title: string, text?: string) {
	await appSwal.fire({ title, text, icon: "info" });
}

/** Pide un texto al usuario; devuelve undefined si cancela o lo deja vacío */
export async function swalPromptText({
	title,
	initialValue = "",
	confirmText = "Save",
}: {
	title: string;
	initialValue?: string;
	confirmText?: string;
}) {
	const { isConfirmed, value } = await appSwal.fire<string>({
		title,
		input: "text",
		inputValue: initialValue,
		showCancelButton: true,
		confirmButtonText: confirmText,
		inputValidator: (v) => (v.trim() ? null : "Name can't be empty"),
	});
	return isConfirmed ? value?.trim() : undefined;
}

export async function swalApiConfirm({
	callback,
	confirmMsg,
	fireSuccess = true,
	successMsg,
}: {
	callback: (() => void) | (() => Promise<void>);
	fireSuccess?: boolean;
	confirmMsg?: string;
	successMsg?: string;
}) {
	await appSwal
		.fire({
			title: "You sure?",
			text: confirmMsg || "This process may not be reversible",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: "Yes, continue",
		})
		.then(async (result) => {
			if (result.isConfirmed) {
				await callback();
				if (fireSuccess) {
					await swalApiSuccessAuto(successMsg);
				}
			}
		});
}
