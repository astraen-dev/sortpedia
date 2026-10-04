// SortPedia adapter for Andrey Astrelin's GrailSort (MIT, 2013).
// Original license and algorithm source: GrailSort.h and GRAIL_LICENSE.txt.
using size_t = unsigned long;
extern "C" void* memcpy(void* destination, const void* source, size_t length) {
    auto* to = static_cast<unsigned char*>(destination);
    auto* from = static_cast<const unsigned char*>(source);
    for (size_t i = 0; i < length; i++) to[i] = from[i];
    return destination;
}
extern "C" void* malloc(size_t) { return nullptr; }
extern "C" void free(void*) {}

static int* inputBase = nullptr;
static int inputLength = 0;
static int* eventLog = nullptr;
static int eventCapacity = 0;
static int eventCount = 0;

struct SortValue {
    int value;
    SortValue& operator=(const SortValue& other) {
        value = other.value;
        const size_t address = reinterpret_cast<size_t>(this);
        const size_t begin = reinterpret_cast<size_t>(inputBase);
        if (inputBase && address >= begin && address < begin + size_t(inputLength) * sizeof(SortValue)) {
            if (eventCount < eventCapacity) {
                eventLog[eventCount * 3] = 1;
                eventLog[eventCount * 3 + 1] = int(this - reinterpret_cast<SortValue*>(inputBase));
                eventLog[eventCount * 3 + 2] = value;
            }
            eventCount++;
        }
        return *this;
    }
};
static int grail_compare(const SortValue* left, const SortValue* right) {
    const size_t begin = reinterpret_cast<size_t>(inputBase);
    const size_t end = begin + size_t(inputLength) * sizeof(SortValue);
    const size_t leftAddress = reinterpret_cast<size_t>(left);
    const size_t rightAddress = reinterpret_cast<size_t>(right);
    if (inputBase && leftAddress >= begin && leftAddress < end &&
        rightAddress >= begin && rightAddress < end) {
        if (eventCount < eventCapacity) {
            eventLog[eventCount * 3] = 0;
            eventLog[eventCount * 3 + 1] = int(left - reinterpret_cast<SortValue*>(inputBase));
            eventLog[eventCount * 3 + 2] = int(right - reinterpret_cast<SortValue*>(inputBase));
        }
        eventCount++;
    }
    return (left->value > right->value) - (left->value < right->value);
}
#define NULL nullptr
#define SORT_TYPE SortValue
#define SORT_CMP(a,b) grail_compare(a,b)
#include "GrailSort.h"
extern "C" int grail_sort(int* array, int length, int* log, int capacity) {
    inputBase = array;
    inputLength = length;
    eventLog = log;
    eventCapacity = capacity;
    eventCount = 0;
    GrailSort(reinterpret_cast<SortValue*>(array), length);
    inputBase = nullptr;
    return eventCount;
}

extern "C" void grail_sort_raw(int* array, int length) {
    inputBase = nullptr;
    GrailSort(reinterpret_cast<SortValue*>(array), length);
}
