/***************************************************************************
 * The contents of this file were generated with Amplify Studio.           *
 * Please refrain from making any modifications to this file.              *
 * Any changes to this file will be overwritten when running amplify pull. *
 **************************************************************************/

import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { ModelResult } from "../API.ts";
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
export declare type ModelResultUpdateFormInputValues = {
    modelName?: string;
    homeTeamWinChance?: number;
};
export declare type ModelResultUpdateFormValidationValues = {
    modelName?: ValidationFunction<string>;
    homeTeamWinChance?: ValidationFunction<number>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type ModelResultUpdateFormOverridesProps = {
    ModelResultUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    modelName?: PrimitiveOverrideProps<TextFieldProps>;
    homeTeamWinChance?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type ModelResultUpdateFormProps = React.PropsWithChildren<{
    overrides?: ModelResultUpdateFormOverridesProps | undefined | null;
} & {
    id?: string;
    modelResult?: ModelResult;
    onSubmit?: (fields: ModelResultUpdateFormInputValues) => ModelResultUpdateFormInputValues;
    onSuccess?: (fields: ModelResultUpdateFormInputValues) => void;
    onError?: (fields: ModelResultUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: ModelResultUpdateFormInputValues) => ModelResultUpdateFormInputValues;
    onValidate?: ModelResultUpdateFormValidationValues;
} & React.CSSProperties>;
export default function ModelResultUpdateForm(props: ModelResultUpdateFormProps): React.ReactElement;
