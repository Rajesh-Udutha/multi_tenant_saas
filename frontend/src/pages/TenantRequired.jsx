function TenantRequired() {
  return (
    <main
      className="px-4 md:px-8  flex flex-col items-center justify-center"
      style={{ backgroundColor: "#f7f7f7" }}
    >
      <div className="max-w-md w-full">
        <div className="p-6 rounded-lg bg-white border border-slate-300 shadow-xs md:p-6 dark:bg-neutral-800 dark:border-neutral-700">
          <h1 className="text-slate-900 text-center text-xl font-bold dark:text-slate-50">
            Tenant Required!
          </h1>
          <p className="text-center text-slate-600 dark:text-slate-400 mt-2">
            Please access this application using your company's sub-domain URL.
          </p>
        </div>
      </div>
    </main>
  );
}

export default TenantRequired;