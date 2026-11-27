import os
import sys
import time

# Ensure backend root is in sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from tests.test_security import run_security_suite
from tests.test_enterprise_standards import run_enterprise_standards_suite

def main():
    print("\n" + "#" * 65)
    print("      HEXAWARE AI SOLUTION STUDIO - UNIFIED TEST RUNNER")
    print("#" * 65 + "\n")
    
    start_time = time.perf_counter()
    suites = [
        ("AI Security & Guardrails (OWASP Top 10)", run_security_suite),
        ("Enterprise Architecture & Standards", run_enterprise_standards_suite),
    ]

    results = []
    for name, suite_fn in suites:
        print(f"\n>>> Running: {name}...")
        try:
            passed = suite_fn()
            results.append((name, passed, None))
        except Exception as e:
            results.append((name, False, str(e)))

    total_time = (time.perf_counter() - start_time) * 1000

    print("\n" + "=" * 65)
    print("                    MASTER TEST SUMMARY")
    print("=" * 65)
    all_passed = True
    for name, passed, err in results:
        status_str = "[PASS]" if passed else "[FAIL]"
        err_msg = f" (Error: {err})" if err else ""
        print(f"  {status_str} {name}{err_msg}")
        if not passed:
            all_passed = False

    print("-" * 65)
    print(f"Total Execution Time: {total_time:.1f}ms")
    print(f"Overall Test Status: {'ALL SUITES PASSED (100% READY)' if all_passed else 'SOME TESTS FAILED'}")
    print("=" * 65 + "\n")

    sys.exit(0 if all_passed else 1)

if __name__ == "__main__":
    main()
