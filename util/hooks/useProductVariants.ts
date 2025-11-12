// hooks/useProductVariants.ts
import { useState, useMemo } from "react";

export const useProductVariants = (product: any) => {
  if (!product || !product.variants || !product.options) {
    return {
      selectedOptions: {},
      selectedVariant: null,
      displayPrice: 0,
      availableVariants: [],
      optionTypes: [],
      isOptionAvailable: () => false,
      selectOption: () => {},
      clearAllSelections: () => {},
      hasOptions: false,
    };
  }

  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, string>
  >({});

  // Get available variants based on current selection
  const availableVariants = useMemo(() => {
    if (!product.variants || !Array.isArray(product.variants)) return [];

    return product.variants.filter((variant) =>
      Object.entries(selectedOptions).every(
        ([key, value]) => variant.options?.[key] === value
      )
    );
  }, [product.variants, selectedOptions]);

  // Get currently selected variant
  const selectedVariant = useMemo(() => {
    // Simple product with no options
    if (!product.options || product.options.length === 0) {
      return product.variants?.[0] || null;
    }

    // Check if all options are selected
    const allOptionsSelected = product.options.every(
      (option: any) => selectedOptions[option.type] !== undefined
    );

    if (allOptionsSelected) {
      return availableVariants[0] || null;
    }

    return null;
  }, [selectedOptions, availableVariants, product.options, product.variants]);

  // Check if an option value is available
  const isOptionAvailable = (
    optionType: string,
    optionValue: string
  ): boolean => {
    // If this is the currently selected option, it's always available
    if (selectedOptions[optionType] === optionValue) {
      return true;
    }

    // Create temporary selection to test availability
    const tempSelection = {
      ...selectedOptions,
      [optionType]: optionValue,
    };

    // Check if any variant matches this temporary selection
    return (
      product.variants?.some((variant) =>
        Object.entries(tempSelection).every(
          ([key, value]) => variant.options?.[key] === value
        )
      ) || false
    );
  };

  // Handle option selection
  const selectOption = (optionType: string, optionValue: string) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [optionType]: optionValue,
    }));
  };

  // Clear all selections
  const clearAllSelections = () => {
    setSelectedOptions({});
  };

  // Calculate display price
  const displayPrice = useMemo(() => {
    const base = parseFloat(product.base_price?.toString() || "0");
    const offset = selectedVariant
      ? parseFloat(selectedVariant.price_offset?.toString() || "0")
      : 0;
    return base + offset;
  }, [product.base_price, selectedVariant]);

  // Get option types dynamically
  const optionTypes = product.options?.map((opt: any) => opt.type) || [];

  return {
    selectedOptions,
    selectedVariant,
    displayPrice,
    availableVariants,
    optionTypes,
    isOptionAvailable,
    selectOption,
    clearAllSelections,
    hasOptions: optionTypes.length > 0,
  };
};
