#include <filesystem>
#include <iostream>
#include <chrono>
#include <algorithm>
#include <set>
#include <string>
#include <cctype>

namespace fs = std::filesystem;

int main() {
    std::cout << "========== PROJECT COPIER ==========\n";
    std::cout << "Supported formats: PDF, DOCX, PNG, JPG\n\n";

    std::string sourceInput;
    std::string targetInput;

    std::cout << "Enter source folder path: ";
    std::getline(std::cin, sourceInput);

    std::cout << "Enter output folder path: ";
    std::getline(std::cin, targetInput);

    if (sourceInput.empty() || targetInput.empty()) {
        std::cerr << "\nError: Paths cannot be empty.\n";
        return 1;
    }

    try {
        fs::path source = fs::weakly_canonical(sourceInput);
        fs::path target = fs::weakly_canonical(targetInput);

        if (!fs::is_directory(source)) {
            std::cerr << "\nSource is not a directory.\n";
            return 1;
        }

        if (source == target) {
            std::cerr << "\nUse a different output directory.\n";
            return 1;
        }

        fs::create_directories(target);

        std::set<std::string> allowed = {
            ".pdf", ".docx", ".png", ".jpg", ".jpeg"
        };

        int copied = 0;
        int skipped = 0;
        int failed = 0;

        auto start = std::chrono::steady_clock::now();

        for (const auto& item : fs::directory_iterator(source)) {
            if (!item.is_regular_file() || item.is_symlink())
                continue;

            auto ext = item.path().extension().string();

            std::transform(
                ext.begin(),
                ext.end(),
                ext.begin(),
                [](unsigned char c) {
                    return std::tolower(c);
                }
            );

            if (!allowed.count(ext))
                continue;

            auto destination = target / item.path().filename();

            if (fs::exists(destination)) {
                ++skipped;
                std::cout << "Already exists: "
                    << item.path().filename() << '\n';
                continue;
            }

            std::error_code error;

            if (fs::copy_file(
                item.path(),
                destination,
                fs::copy_options::none,
                error
            )) {
                ++copied;
                std::cout << "Copied: "
                    << item.path().filename() << '\n';
            }
            else {
                ++failed;
                std::cerr << item.path().filename()
                    << ": " << error.message() << '\n';
            }
        }

        auto seconds = std::chrono::duration<double>(
            std::chrono::steady_clock::now() - start
        ).count();

        std::cout << "\n========== RESULTS ==========\n";
        std::cout << "Copied: " << copied << '\n';
        std::cout << "Skipped: " << skipped << '\n';
        std::cout << "Errors: " << failed << '\n';
        std::cout << "Seconds: " << seconds << '\n';
        std::cout << "=============================\n";

        return failed ? 2 : 0;
    }
    catch (const std::exception& e) {
        std::cerr << "\nError: " << e.what() << '\n';
        return 1;
    }
}
