.DEFAULT_GOAL := help

.PHONY: all help serve test test-setup lint clean

TOP_DIR := $(shell git rev-parse --show-toplevel 2>/dev/null || pwd)
SRC_PATH := $(TOP_DIR)/src
PORT ?= 8000

all: serve ## Serve the site

help: ## List targets
	@grep -E '^[a-z-]+:.*##' $(MAKEFILE_LIST) | sed 's/:.*## /\t/'

serve: ## Serve the site locally
	@python3 -m http.server $(PORT) --directory $(SRC_PATH)

test-setup: ## Install npm packages and Chromium
	@npm install
	@npx playwright install --with-deps chromium

test: test-setup ## Run the end-to-end tests
	@npx playwright test

lint: ## Lint JavaScript
	@npx eslint src tests

clean: ## Remove generated files
	@rm -rf node_modules tests/results tests/report _site
