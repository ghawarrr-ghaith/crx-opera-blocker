# Website Blocker - CSS Architecture

## Structure

```
website-blocker/
├── styles/
│   ├── variables.css       # Design tokens & themes
│   ├── components.css      # Component index (imports all below)
│   ├── cards.css          # Card components
│   ├── buttons.css        # Button components
│   ├── inputs.css         # Input components
│   ├── switches.css       # Toggle switches
│   ├── tables.css         # Data tables
│   ├── icons.css          # Icon boxes
│   └── utilities.css      # Helper classes
├── popup.css              # Popup-specific styles
└── options.css            # Options page styles
```

## Import Chain

```
popup.css / options.css
  ↓
  ├── variables.css (design tokens)
  └── components.css (component index)
        ↓
        ├── cards.css
        ├── buttons.css
        ├── inputs.css
        ├── switches.css
        ├── tables.css
        ├── icons.css
        └── utilities.css
```

## Design Tokens

All design tokens are centralized in `variables.css`:
- **Colors**: FBC Red, Director Black, Concrete Grey
- **Themes**: Light (Bureau) & Dark (Oldest House)
- **Radius**: Strict `0px` (Brutalist)
- **Shadows**: `none` (Flat design)

## Component Files

Each component file is single-responsibility:
- **cards.css**: Card layouts with headers/bodies/footers
- **buttons.css**: Primary & destructive buttons
- **inputs.css**: Text inputs & form fields
- **switches.css**: Brutalist toggle switches
- **tables.css**: Data tables & list views
- **icons.css**: Icon containers with color variants
- **utilities.css**: Flexbox, grid, spacing, text helpers

## Usage

Simply import the main CSS files in your HTML:

```html
<link rel="stylesheet" href="popup.css">
<!-- or -->
<link rel="stylesheet" href="options.css">
```

The `@import` statements will automatically load all dependencies.
