/***************************************************************************
 * The contents of this file were generated with Amplify Studio.           *
 * Please refrain from making any modifications to this file.              *
 * Any changes to this file will be overwritten when running amplify pull. *
 **************************************************************************/

import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
export declare type EscapeHatchProps = {
    [elementHierarchy: string]: Record<string, unknown>;
} | null;
export declare type VariantValues = {
    [key: string]: string;
};
export declare type Variant = {
    variantValues: VariantValues;
    overrides: EscapeHatchProps;
};
export declare type ValidationResponse = {
    hasError: boolean;
    errorMessage?: string;
};
export declare type ValidationFunction<T> = (value: T, validationResponse: ValidationResponse) => ValidationResponse | Promise<ValidationResponse>;
export declare type ModelResultCreateFormInputValues = {
    modelName?: string;
    homeTeamWinChance?: number;
};
export declare type ModelResultCreateFormValidationValues = {
    modelName?: ValidationFunction<string>;
    homeTeamWinChance?: ValidationFunction<number>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type ModelResultCreateFormOverridesProps = {
    ModelResultCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    modelName?: PrimitiveOverrideProps<TextFieldProps>;
    homeTeamWinChance?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type ModelResultCreateFormProps = React.PropsWithChildren<{
    overrides?: ModelResultCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: ModelResultCreateFormInputValues) => ModelResultCreateFormInputValues;
    onSuccess?: (fields: ModelResultCreateFormInputValues) => void;
    onError?: (fields: ModelResultCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: ModelResultCreateFormInputValues) => ModelResultCreateFormInputValues;
    onValidate?: ModelResultCreateFormValidationValues;
} & React.CSSProperties>;
export default function ModelResultCreateForm(props: ModelResultCreateFormProps): React.ReactElement;
